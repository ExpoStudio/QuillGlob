const talkedRecently = new Set()
module.exports = {
  name: 'cmdcall',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The Command Assitance is currently on cool down for you. Try again soon (20)`);

    } else {
      const embed = new Discord.MessageEmbed()
        .setColor('#00FF00')
        .setTitle('(-Call) Command Assistance')
        .setDescription('The call command is more of a thing for fun. It allows you to chat with users by sending messages in embed. There are multiple commands linked for this to function. ')
        .addFields(
          { name: 'Reminder', value: ' "-" is the prefix. With this in mind, make sure you type that before using any command.' },
          { name: 'call>quinnard', value: 'Calls Quinnward. Created souley for memes.' },
          { name: 'call <@member>', value: 'Use this command to call someone. If an ongoing call is present, you cannot use this' },
          { name: 'answer', value: 'Use this to answer an incoming call' },
          { name: 'decline', value: 'Use this to decline an incoming call' },
          { name: 'respond <message>', value: 'Use this to actually talk in the call. If you were the one who called, you will be granted call admin permissions. Also, Gif or Image links can be sent in responses as the Image embed. That only works IIFFF there is ONLY a link in the response' },
          { name: 'hangup / leave', value: 'leaves a call. Attempts to end the call if only one person is left' },
          { name: 'join', value: 'Joins an ongoing call' },
          { name: 'cmute <@member> <reason?>', value: 'call admin permission. Mutes a player in a call' },
          { name: 'cunmute <@member> <reason?>', value: 'Unmutes a player in a call' },
          { name: 'ckick <@member> <reason?>', value: 'removes a user from the call' },
          { name: 'block <@member> <reason>', value: 'If you are annoyed by someone calling you, simply use this command to block them. This prevents them from calling you' },
          { name: 'unblock <@member> <reason>', value: 'If you are no longer annoyed by someone calling you, you can unblock them by using this command. This allows them to call you again' },
        )
        .setFooter('Assistance Handler.');
      message.reply(embed);
      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 20000);
    }
  }
  //const owner = "<@725868682659495977>"
}         
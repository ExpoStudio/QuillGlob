const talkedRecently = new Set()
module.exports = {
  name: 'assistance3',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The Command Assitance is currently on cool down for you. Try again soon (20)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'smashers') & (message.content === '-info>help2')) {
        message.channel.send('im sure you are **fine**.... again ....')

      } else {
        const embed = new Discord.MessageEmbed()
          .setColor('#00FF00')
          .setTitle('SquillGlob Command Assistance Page 3 ; Welcome back!')
          .setDescription('Here is a list of fields that contains all the commands, and what they do. Use (-info>help1) to go back to the first page, (-info>help2) to go to the next). Additionally, If you would like more detail on a certain command field, use (-info>commands)')
          .addFields(
            { name: 'Reminder', value: ' "-" is the prefix. With this in mind, make sure you type that before using any command. Commands do not include any "generic responses" that bot will respond to. Depending on what you have done, certain categories of comands will be unavailable to you. So watch out...' },
            { name: 'Generic Responses', value: 'Info on this is on page 1' },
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
            { name: 'react <emoji / text>', value: 'Use this to react to the most recently sent message.' },
            { name: 'pvp <@member> <tool?>', value: 'Battle it out with someone in a furious 1v1. If they die, their items will be dropped collecting them for yourself. If you ' },
            { name: 'nametag <@member> <renamename>', value: 'If you acquire a nametag, use this command to rename anyone in the server. If the bot has a lower role than someone, it cannot rename them' },
            { name: 'give <@member> <valid:item>', value: 'Give an item to someone. More items may be added to the list later, but the list of valid items goes as follows: nametag, fire_charge, fire_res / fire_resistance, ink_sac, trust, bone, gold, blast_furnace, and bed. You must be Opped to use this command' },
            { name: 'clear <@member> <valid:item>', value: 'Removes an item from someone. The list of valid items are above' },
            { name: 'op <@member>', value: 'Gives operator permissions to use operator command. Only the developer can use this' },
            { name: 'deop <@member>', value: 'Removes operator permissions to use operator commands. Only the developer can use this' },
            { name: 'inventory <@member?> / inv <@member?>', value: "See what items you've collected, your life status, and operator status. either use the command by itself to check your inventory, or ping someone to check THEIR inventory" },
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
  }
}          
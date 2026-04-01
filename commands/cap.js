const talkedRecently = new Set()
module.exports = {
  name: 'cap',
  description: "door",
  execute(message, args) {


    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Calling cap has made you tired. (20)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'lol') & (message.content === 'taunt>inspect>dookie')) {
        message.channel.send('you cannot taunt bro.')

      } else {
        const Discord = require('discord.js')
        const cap = new Discord.MessageAttachment('./imagos/cap.mp4')
        message.channel.send(cap).then(message.delete);
      }
    }

    // the user can type the command ... your command code goes here :)

    // Adds the user to the set so that they can't talk for a minute
    talkedRecently.add(message.author.id);
    setTimeout(() => {
      // Removes the user from the set after a minute
      talkedRecently.delete(message.author.id);
    }, 20000);
  }
}



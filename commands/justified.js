const talkedRecently = new Set()
const Discord = require('discord.js')
module.exports = {
  name: 'justified',
  description: "can you dance?",
  execute(message, args, client) {



    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The dancing with proper justification has tired you out. You need to calm down for a bit. (6)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'lol') & (message.content === '-e>justified')) {
        message.channel.send('You cant dance you moron').then(message.react('<a:load2:838191308618989569>')).then(client.user.setActivity("Unable to emote: you cant dance")).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 3000));

      } else {
        const embed = new Discord.MessageEmbed()
          .setColor('#008000')
          .setTitle('Justified')
          .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
          .setImage('https://cdn.discordapp.com/attachments/846839002275119115/848285196645302302/Justified.gif')
        message.reply(embed).then(message.react('<a:load2:838191308618989569>')).then(client.user.setActivity("Successfully Emoted: Justified")).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 3000));

      }
      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 6000);
    }
  }
}




const talkedRecently = new Set()
module.exports = {
  name: 'mcfact',
  description: "door",
  execute(message, args) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`You have already read this minecraft fact. You can read it again in a short while. (20)`);
    } else {
      const Discord = require('discord.js')
      if (message.member.roles.cache.some(role => role.name === 'lol') & (message.content === '-mcfact')) {
        message.channel.send('Bruh. You are too dumb to use this command lol ')

      } else {
        const embed = new Discord.MessageEmbed()
          .setColor('#808080')
          .setTitle('Minecraft Fact #2')
          .setDescription('Since latters and trapdoors have the same block hotbox length, it is possible to block skip latters and climb them, meaning if you place latters and trapdoors in a 1 after 1 pattern you can climb the wall without covering the entire wall with latters.')
          .setFooter('Crazy right? The Youtube video below is a demonstration of this', 'https://u.cubeupload.com/UlsPPi/thebestthing.gif');
        message.reply(embed);
        message.channel.send('https://www.youtube.com/watch?v=YEEFFde3H68')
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
}



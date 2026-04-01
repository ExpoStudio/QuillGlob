const talkedRecently = new Set()
module.exports = {
  name: 'fact',
  description: "door",
  execute(message, args) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`You have already ready this fact. You can read it again in a little bit. (20)`);
    } else {
      const Discord = require('discord.js')
      if (message.member.roles.cache.some(role => role.name === 'lol') & (message.content === '-mcfact')) {
        message.channel.send('Bruh. You are too dumb to use this command lol ')

      } else {
        const embed = new Discord.MessageEmbed()
          .setColor('#FFA500')
          .setTitle('Fact you may have not known')
          .setDescription('Did you know that the letter "E" is the second most popularkey to be typed on a keyboard? The first one is the spacebar')
          .setImage('//i5.walmartimages.com/asr/4fe8f8c6-44a4-48eb-9710-63ffe4d17d1b_1.4c600099911efa9586a2ff0fc6596edc.jpeg')
          .setFooter('Crazy right? Maybe not? Tuff.');
        message.reply(embed);
      }
      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 5000);
    }
  }
}




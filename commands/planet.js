const talkedRecently = new Set()
module.exports = {
  name: 'planet',
  description: "door",
  execute(message, args) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Woah woah waoh there buddy. Over confident much? Calm down. (15)`);
    } else {
      const Discord = require('discord.js')
      if (message.member.roles.cache.some(role => role.name === 'lol') & (message.content === '-taunt>planet')) {
        message.channel.send('You are so bad, you dont even have the right to taunt lol')

      } else {
        const embed = new Discord.MessageEmbed()
          .setColor('#00FFFF')
          .setTitle('You call that dancing?')
          .setDescription('Do it, like this')
          .setThumbnail('https://i.pinimg.com/originals/7a/18/22/7a18220fb743270a323865ebf544d4e0.jpg')
          .setImage('https://media.tenor.com/images/a1860400d386eda6f2dc55296fbddfc6/tenor.gif')
          .setFooter('Who put YOU on the planet?');
        message.reply(embed);
      }


      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 15000);
    }
  }
}



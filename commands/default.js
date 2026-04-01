const talkedRecently = new Set()
module.exports = {
  name: 'default',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`You need to wait bro. You are going to tire yourself out. (4)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'lol') & (message.content === '-e>default')) {
        message.channel.send('Um... can you DANCE!? NOPE LOL GET OUT')

      } else {
        const embed = new Discord.MessageEmbed()
          .setColor('#FFFFFF')
          .setTitle('DEFAULT DANCED ON')
          .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
          .setImage('https://cdn.discordapp.com/attachments/737072613418991676/839271839851479060/ezgif.com-gif-maker_7.gif')
        message.reply(embed);
      }

      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 4000);
    }
  }
}













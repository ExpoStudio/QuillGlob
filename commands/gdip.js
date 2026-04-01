const talkedRecently = new Set()
module.exports = {
  name: 'gdip',
  description: "door",
  execute(message, args) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`You cannot dip because you are tired. Calm down first. (8)`);
    } else {
      const Discord = require('discord.js')
      if (message.member.roles.cache.some(role => role.name === 'lol') & (message.content === '-e>gooddip')) {
        message.channel.send('If you cant even run, how do you expect to dip lol?')

      } else {
        const embed = new Discord.MessageEmbed()
          .setColor('#FFFFFF')
          .setTitle('Good Dip')
          .setDescription('I am Out. Peace.')
          .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
          .setImage('https://cdn.discordapp.com/attachments/737072613418991676/839607511341989909/ezgif.com-gif-maker_9.gif')
          .setFooter('No Sir. Not today.');
        message.reply(embed);
      }
      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 8000);
    }
  }
}




















//
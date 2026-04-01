const talkedRecently = new Set()
module.exports = {
  name: 'fire',
  description: "door",
  execute(message, args) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Stop tying to play with fire. You will burn yourself! (10)`);

    } else {
      const Discord = require('discord.js')
      const embed = new Discord.MessageEmbed()
        .setColor('#FF0000')
        .setTitle('Woah... Thats fire!')
        .setDescription('Woah thats pretty cool bro')
        .setImage('https://cdn.discordapp.com/attachments/556643180188008461/840575493043650581/record1620405221621.gif')
        .setFooter('Wow');
      message.reply(embed).then(message.delete());
    }
    // the user can type the command ... your command code goes here :)

    // Adds the user to the set so that they can't talk for a minute
    talkedRecently.add(message.author.id);
    setTimeout(() => {
      // Removes the user from the set after a minute
      talkedRecently.delete(message.author.id);
    }, 10000);
  }
}

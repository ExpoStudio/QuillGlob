const talkedRecently = new Set()
module.exports = {
  name: 'duo',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Literalmente tienes que esperar hasta que puedas usar este (cinco segundos)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'Agent ShrimP') & (message.content === '-e>duo_staff')) {
        const embed = new Discord.MessageEmbed()
          .setColor('#FFFFFF')
          .setTitle('No te gustaria es hermano')
          .setImage('https://cdn.discordapp.com/attachments/737072613418991676/839271932306522122/duo.gif')
          .setFooter('Si Si... Tu no gustaria es hermano. Si, esos son pezones.')
        message.reply(embed);

      } else {
        message.channel.send('Um... Tu no eres duolingo. ')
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




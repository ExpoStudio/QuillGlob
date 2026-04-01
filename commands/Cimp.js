const talkedRecently = new Set()
module.exports = {
  name: 'Cimp',
  description: "door",
  execute(message, args, client) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Your going to get blocked if you spam call bro. wait. (10)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'broke') & (message.content === '-call>imposter')) {
        message.channel.send('It apppears as such that you dont have a squillyphone')

      } else {
        const embed = new Discord.MessageEmbed()
          .setColor('#FF0000')
          .setTitle('HELLO?')
          .setDescription('Is This Among Us? Is this Imposter from Among Us?')
          .setThumbnail('https://cdn.discordapp.com/attachments/846839002275119115/848271216632135680/ezgif.com-gif-maker.jpg')
          .setImage('https://cdn.discordapp.com/attachments/846839002275119115/848275155397640192/IMpsoe.jpg')
          .setTimestamp()
          .setFooter('*YES, THIS IS AMONG US IMPOSTER, WHAT DO YOU WANT FROM ME*', 'https://i.pinimg.com/originals/7b/8b/9c/7b8b9cbc22da0f51cc6710d470a70abd.png');
        message.reply(embed).then(client.user.setActivity("Successfully Called: Imposter From AmongUs")).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 3000));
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
}

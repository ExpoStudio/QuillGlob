const talkedRecently = new Set()
module.exports = {
  name: 'hmm',
  description: "door",
  execute(message, args, client) {



    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`While thinking about this, you thunk too hard. You need a short brain break. (5)`).then(client.user.setActivity("Unable to emote: cooldown")).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 3000));;
    } else {
      const Discord = require('discord.js')
      if (message.member.roles.cache.some(role => role.name === 'lol') & (message.content === '-e>hmm')) {
        message.channel.send('You cant think lol').then(client.user.setActivity("Unable to emote: User cannot dance")).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 3000));

      } else {
        const embed = new Discord.MessageEmbed()
          .setColor('#FFFFFF')
          .setTitle('HMMMMM')
          .setDescription('yes')
          .setImage('https://cdn.discordapp.com/attachments/737072613418991676/839653214659936256/deepfried_1620259299566.jpg')
          .setFooter('The sence here is not made out of common.');
        message.reply(embed).then(client.user.setActivity("Successfully Emoted: hmm")).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 3000));;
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





const talkedRecently = new Set()
module.exports = {
  name: 'ban',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')


    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Nope. You cant troll anyone right now. (1:00)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'lol') & (message.content === '-taunt>trolling>ban')) {
        message.channel.send('You really thought..... now didnt you. Get dookied lol')

      } else {
        const attach = new Discord.MessageAttachment('./imagos/troll.mp4')
        const embed = new Discord.MessageEmbed()
          .setColor('#800080')
          .setTitle('We Do A Little Trolling')
          .setDescription('the video below is not for everyone....                                                 ')
          .setThumbnail('https://cdn1.bbcode0.com/uploads/2021/5/6/ad0f206d76e4905c0ad15c06b6218200-full.jpg')
          .setImage('https://media.discordapp.net/attachments/737072613418991676/839648280287117312/troll.mp4')
        message.reply(embed);
        message.channel.send(attach)
      }


      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 60000);
    }
  }
}


















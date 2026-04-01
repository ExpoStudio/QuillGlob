const talkedRecently = new Set()
module.exports = {
  name: 'Cquinnard',
  description: "door",
  execute(message, args, client) {
    const Discord = require('discord.js')
    const messageArgs = args.join(" ")

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Even if you're calling quinnard to recognize his talent, hes going to think you are spogsglop if you keep spamming him with calls. Just ask <@766823777878540298>. (15)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'broke') & (message.content === '-call>Quinnard')) {
        message.channel.send('It apppears as such that you dont have a squillyphone');

      } else if (!messageArgs) {
        const embed = new Discord.MessageEmbed()
          .setColor('#00FFFF')
          .setTitle('HELLO?')
          .setDescription('Youve reached the house of unrecognized talent; Please start after the #####')
          .setImage('https://cdn.discordapp.com/attachments/846839002275119115/848275326429298728/image.jpg')
          .setTimestamp()
          .setFooter(`Squidblob#2985... heeyyy buuudddyyyyy. This call was made by ${message.member.user.tag}`)
        message.channel.send(embed)

      } else {
        const embed = new Discord.MessageEmbed()
          .setColor('#00FFFF')
          .setTitle('HELLO?')
          .setDescription('Youve reached the house of unrecognized talent; Please start after the #####')
          .addFields(
            { name: `Call message from ${message.member.user.tag}`, value: `${messageArgs}`, inline: true },
            { name: "query", value: "What is your responce to this statement..." }
          )
          .setImage('https://cdn.discordapp.com/attachments/846839002275119115/848275326429298728/image.jpg')
          .setTimestamp()
          .setFooter(`My apologies... Squidblob... This call was made to you by ${message.member.user.tag}`)
        message.channel.send(`<@766823777878540298>, ${message.member.user.tag} has something to say to you........`).then(setTimeout(function() { message.channel.send(embed) }, 3000));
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
















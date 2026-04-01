const talkedRecently = new Set()
module.exports = {
  name: 'circus',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Dude. I never realized you wanted to go to the circus so much. But for crying out lout. WAIT. (10)`);
    } else {

      if (message.member.roles.cache.some(role => role.name === 'lol') & (message.content === '-taunt>circus')) {
        message.channel.send('Chances are you are using this against someone else. But news flash bro, you were already a circus. Cant use this one.')

      } else
        if (message.content === '-taunt>circus') {
          const embed = new Discord.MessageEmbed()
            .setColor('#FF0000')
            .setTitle('Do you like clowns?')
            .setDescription('Well now you get to be one.')
            .setThumbnail('https://cdn.discordapp.com/attachments/737072613418991676/839601555644743701/circ.jpg')
            .setImage('https://cdn.discordapp.com/attachments/556643180188008461/839597554647564308/image1.jpg')
            .setFooter('Except you arent. Because you are a circus. So like get dookied on lol');
          message.reply(embed);

        } else {
          let pingmember = message.mentions.members.first()
          if (pingmember.roles.cache.some(role => role.name === 'QuillGlob')) {
            const embed = new Discord.MessageEmbed()
              .setColor('#FF0000')
              .setTitle('You Are Just So.... OOOOOOOOOOHHH my gosh.')
              .setDescription(`You see? This is exactly why you are a clown`)
              .setThumbnail('https://cdn.discordapp.com/attachments/737072613418991676/839601555644743701/circ.jpg')
              .setImage('https://cdn.discordapp.com/attachments/556643180188008461/839597554647564308/image1.jpg')
              .setFooter(`You are really stupid. You really thought you could call me out like that?? NO!`);
            message.reply(embed);


          } else {
            let pingmember = message.mentions.members.first()
            const embed = new Discord.MessageEmbed()
              .setColor('#FF0000')
              .setTitle('Do you like clowns?')
              .setDescription(`Well, ${pingmember} now you get to be one.`)
              .setThumbnail('https://cdn.discordapp.com/attachments/737072613418991676/839601555644743701/circ.jpg')
              .setImage('https://cdn.discordapp.com/attachments/556643180188008461/839597554647564308/image1.jpg')
              .setFooter(`Wait a second Except you arent. Because you are a circus. So like get dookied on lol`);
            message.channel.send(embed);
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
}




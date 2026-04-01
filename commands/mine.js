const talkedRecently = new Set()
const Discord = require('discord.js')
module.exports = {
  name: 'mine',
  description: "this is a ping command!",
  execute(message, args) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Stop trying to emote so much otherwise youll just tire yourself out buddy. (10)`);

    } else if (message.member.roles.cache.some(role => role.name === 'lol')) {
      let pong = message.author.id
      let ping = `<@${pong}> You wish you could dance lol`
      message.channel.send(ping)

    } else {
      if (message.member.roles.cache.some(role => role.name === 'Luigi')) {
        const embed = new Discord.MessageEmbed()
          .setColor('#008000')
          .setTitle('Luigi')
          .setDescription('Get pooted on.')
          .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
          .setImage('https://cdn.discordapp.com/attachments/737072613418991676/841751033825722398/project_1620656706659.gif')
          .setFooter('Luigi. Luigi. Oh yeah. Oh yeah');
        message.reply(embed);




      } else {
        if (message.member.roles.cache.some(role => role.name === '🍝Mario🍝')) {
          const embed = new Discord.MessageEmbed()
            .setColor('#FF0000')
            .setTitle('TOPH')
            .setDescription('It must be pretty TOPH for you knowing that you wont have this emote ha.')
            .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
            .setImage('https://cdn.discordapp.com/attachments/737072613418991676/841785840702586890/project_1620765362098.gif')
            .setFooter("Yes ma'am");
          message.reply(embed);




        } else {
          if (message.member.roles.cache.some(role => role.name === 'Agent ShrimP')) {
            const embed = new Discord.MessageEmbed()
              .setColor('#CEFFF3')
              .setTitle('AAAYYYNNG')
              .addFields(
                { name: 'Lol', value: "You seem pretty AANGry. You'd better APPAlogize right now" },
              )
              .setDescription("Arent you just filled with AANGuish that this didnt get APPAlied to you? Yeah thats pretty TOPH.")
              .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
              .setImage("https://cdn.discordapp.com/attachments/737072613418991676/841751033574326352/project_1620733647295.gif")
              .setFooter("You SOKKA dookie cans");
            message.reply(embed);
            //







          } else {
            if (message.member.roles.cache.some(role => role.name === 'Koopa')) {
              const embed = new Discord.MessageEmbed()
                .setColor('#0059FF')
                .setTitle('Horny shell has joined the SHELLebration')
                .setDescription("I wanted to give my all to her but I figured SHELL come to me. She is just so sCUTE man.")
                .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
                .setImage("https://cdn.discordapp.com/attachments/737072613418991676/841751033201426502/project_1620672967637.gif")
                .setFooter("I tried to bribe a mate for some crystal meth, but he said he didnt SHELL any. It was a TURTLE disaster");
              message.reply(embed);




            } else {
              if (message.member.roles.cache.some(role => role.name === 'Waluigi')) {
                const embed = new Discord.MessageEmbed()
                  .setColor('#902EFF')
                  .setTitle('Waluigii')
                  .setDescription("Sit down loser")
                  .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
                  .setImage("https://cdn.discordapp.com/attachments/737072613418991676/841751034749517864/project_1607095725246.gif")
                  .setFooter("Hey, you cheated.");
                message.reply(embed);




              } else {
                if (message.member.roles.cache.some(role => role.name === "White Privilage")) {
                  const embed = new Discord.MessageEmbed()
                    .setColor('#F6F6F6')
                    .setTitle('Matk')
                    .setDescription("This is an extra five hundred and seventy four quintillion reasons as to why mark should be a lower role")
                    .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
                    .setImage("https://cdn.discordapp.com/attachments/737072613418991676/841751034972209222/project_1607124391372.gif")
                    .setFooter("Because im right. And you're bad");
                  message.reply(embed);






                } else {
                  message.channel.send('you do not have a personalized emote assigned to you, therefore, you were given a default one.')
                  const embed = new Discord.MessageEmbed()
                    .setColor('##00C9FF')
                    .setTitle('OOOOOH')
                    .setDescription("Hop off my block")
                    .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
                    .setImage("https://cdn.discordapp.com/attachments/737072613418991676/841751034170048562/Heres_a_man_dancing._yes_i_animated_this.gif")
                    .setFooter("You talk mad smack for someone within render distance");
                  message.reply(embed);



                }
              }
            }
          }
        }
        // Let's pretend you mentioned the user you want to add a role to (!addrole @user Role Name):

      }
    }

    // the user can type the command ... your command code goes here :)

    // Adds the user to the set so that they can't talk for a minute
    talkedRecently.add(message.author.id);
    setTimeout(() => {
      // Removes the user from the set after a minute
      talkedRecently.delete(message.author.id);
    }, 25000);
  }
}

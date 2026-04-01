const talkedRecently = new Set()
module.exports = {
  name: 'sus',
  description: "this is a ping command!",
  execute(message, args, client) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`If you keep accusing other other too frequently, others will think you are sus. Also, the emergency meeting button is not ready to be pressed yet. Wait it out bro. (30)`).then(client.user.setActivity("Unable to print: Emergency Button is not ready yet")).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 7000));
    } else if (!message.member.roles.cache.some(r => r.name == "ink")) {
      message.channel.send("Unable to print. No ink available")

    } else if (message.member.roles.cache.some(role => role.name === 'ghost')) {
      let pong = message.author.id
      let ping = `<@${pong}> You were already ejected idiot. You cant vote.`
      message.channel.send(ping).then(client.user.setActivity("Unable to print: User already ejected")).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.5") }, 4000))

    } else {
      if (message.member.roles.cache.some(role => role.name === 'lol')) {
        let lol = message.guild.roles.cache.find(role => role.name === "lol");
        let SUS = message.guild.roles.cache.find(role => role.name === "ghost")
        let self = message.author.id
        let SE = ` 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。 <@${self}> was ejected...     。　 　*　ﾟ　ඞ   ,    。   .  •`
        message.channel.send('unfortunitely, you were just too sussy, and no one believed you')
        message.channel.send('. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　.　　　.　')
        message.channel.send('。 　　.　　　.　　　 　　.　　. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。')
        message.channel.send('   . 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　')
        message.channel.send(SE)
        message.channel.send('。 　　.　 　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　.  。　. 　.　　 。　。 　 。　.  .')
        message.channel.send('   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•')
        message.channel.send('.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　ﾟ     .  .').then(client.user.setActivity(`${message.member.user.tag} was ejected: User was not trusted`)).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.5") }, 7000))
        if (message.member.roles.cache.some(r => r.name == "bed")) {
          message.channel.send("Since you had a bed, you were able to prevent becoming a ghost by respawning. Your peers despise you for respawning").then(message.member.roles.remove(SUS))
        } else { message.member.roles.add(SUS); message.member.roles.remove(lol); }

      } else {
        let SUS = message.guild.roles.cache.find(role => role.name === "ghost")
        let pingmember = message.mentions.members.first()
        let self = message.author.id
        if (pingmember.roles.cache.some(role => role.name === 'QuillGlob')) {
          let SE = ` 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。 <@${self}> was ejected...     。　 　*　ﾟ　ඞ   ,    。   .  •`
          message.channel.send('You really tried to vote ME OUT!? Get the fork off :middle_finger:. Mans really tried it')
          message.channel.send('. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　.　　　.　')
          message.channel.send('。 　　.　　　.　　　 　　.　　. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。')
          message.channel.send('   . 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　')
          message.channel.send(SE)
          message.channel.send('。 　　.　 　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　.  。　. 　.　　 。　。 　 。　.  .')
          message.channel.send('   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•')
          message.channel.send('.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　ﾟ     .  .').then(client.user.setActivity(`${message.member.user.tag} was ejected: Im not playing these games. Do not even try to eject me`)).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.5") }, 7000))
          if (message.member.roles.cache.some(r => r.name == "bed")) {
            message.channel.send("Since you had a bed, you were able to prevent becoming a ghost by respawning.").then(message.member.roles.remove(SUS))
          } else { message.member.roles.add(SUS) }

        } else {
          let SUS = message.guild.roles.cache.find(role => role.name === "ghost")
          let pingmember = message.mentions.members.first()
          let self = message.author.id
          if (pingmember.roles.cache.some(role => role.name === 'Agent ShrimP')) {
            let SE = ` 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。 <@${self}> was ejected...     。　 　*　ﾟ　ඞ   ,    。   .  •`
            message.channel.send('You see? Even I have enough decency and common sence enough to know that this is of the utmost cap. Get out.')
            message.channel.send('. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　.　　　.　')
            message.channel.send('。 　　.　　　.　　　 　　.　　. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。')
            message.channel.send('   . 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　')
            message.channel.send(SE)
            message.channel.send('。 　　.　 　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　.  。　. 　.　　 。　。 　 。　.  .')
            message.channel.send('   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•')
            message.channel.send('.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　ﾟ     .  .').then(client.user.setActivity(`${message.member.user.tag} was ejected: User tried to eject a member of SquiddyBoy Studios (That includes you Squidblob)`)).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 8000))
            if (message.member.roles.cache.some(r => r.name == "bed")) {
              message.channel.send("Since you had a bed, you were able to prevent becoming a ghost by respawning.").then(message.member.roles.remove(SUS))
            } else { message.member.roles.add(SUS) }



          } else {
            let pingmember = message.mentions.members.first()
            let user = message.member.user.tag
            let SUS = message.guild.roles.cache.find(role => role.name === "ghost");
            let self = message.author.id
            if (pingmember == self) {
              message.channel.send('Oh... So we are voting for ourselves now? Ight buddy kid')
              message.channel.send('. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　.　　　.　')
              message.channel.send('。 　　.　　　.　　　 　　.　　. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。')
              message.channel.send('   . 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　')
              message.channel.send(` 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。 <@${self}> was ejected    。　 　*　　ඞ   ,  。   .  • `)
              message.channel.send('。 　　.　 　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　.  。　. 　.　　 。　。 　 。　.  .')
              message.channel.send('   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•')
              message.channel.send('.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　ﾟ     .  .').then(client.user.setActivity(`${message.member.user.tag} was ejected: User voted for themselves`)).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.5") }, 8000))
              if (message.member.roles.cache.some(r => r.name == "bed")) {
                message.channel.send("Since you had a bed, you were able to prevent becoming a ghost by respawning.").then(message.member.roles.remove(SUS))
              } else { message.member.roles.add(SUS) }

            } else if (message.content === "-print>eject") {
              message.channel.send('you need to mention the person you are trying to get ejected you moron').then(client.user.setActivity(`Unable to eject; No user was specified`)).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 7000))

            } else {
              let pingmember = message.mentions.members.first()
              let SUS = message.guild.roles.cache.find(role => role.name === "ghost");
              let self = message.author.id
              if (pingmember.roles.cache.some(role => role.name === 'ghost')) {
                message.channel.send('You tried to vote for someone that was already ejected. Now everyone on the ship is sussy of you.')
                message.channel.send('. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　.　　　.　')
                message.channel.send('。 　　.　　　.　　　 　　.　　. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。')
                message.channel.send('   . 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　')
                message.channel.send(` 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。 <@${self}> was ejected    。　 　*　　ඞ   ,  。   .  • `)
                message.channel.send('。 　　.　 　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　.  。　. 　.　　 。　。 　 。　.  .')
                message.channel.send('   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•')
                message.channel.send('.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　ﾟ     .  .').then(client.user.setActivity(`${message.member.user.tag} was ejected: User attempted to vote out a ghost`)).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.5") }, 8000))
                if (message.member.roles.cache.some(r => r.name == "bed")) {
                  message.channel.send("Since you had a bed, you were able to prevent becoming a ghost by respawning.").then(message.member.roles.remove(SUS))
                } else { message.member.roles.add(SUS) }

              } else {
                let pingmember = message.mentions.members.first()
                let safe = message.guild.roles.cache.find(role => role.name === "safe");
                let lol = message.guild.roles.cache.find(role => role.name === "lol");
                let SUS = message.guild.roles.cache.find(role => role.name === "ghost");
                if (pingmember.roles.cache.some(role => role.name === 'safe')) {
                  message.channel.send('You voted out someone who was not an imposter. Now everyone is sussy of you')
                  message.channel.send('. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　.　　　.　')
                  message.channel.send('。 　　.　　　.　　　 　　.　　. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。')
                  message.channel.send('   . 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　')
                  message.channel.send(` 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。 ${pingmember.user.tag} was not an imposter    。　 　*　　ඞ   ,  。   .  • `)
                  message.channel.send('。 　　.　 　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　.  。　. 　.　　 。　。 　 。　.  .')
                  message.channel.send('   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•')
                  message.channel.send('.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　ﾟ     .  .').then(client.user.setActivity(`${pingmember.user.tag} was successfully ejected: User is not an imposter`)).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.5") }, 8000))
                    .then(message.member.roles.remove(safe))
                    .then(message.member.roles.add(lol))
                  if (pingmember.roles.cache.some(r => r.name == "bed")) {
                    message.channel.send("Since you had a bed, you were able to prevent becoming a ghost by respawning. However, trust with your peers has been lost because they are freaked out by you respawning.").then(pingmember.roles.remove(safe)).then(pingmember.roles.remove(SUS))
                  } else { pingmember.roles.add(SUS) }


                } else {
                  let pingmember = message.mentions.members.first();
                  let SUS = message.guild.roles.cache.find(role => role.name === "ghost");
                  if (!pingmember.roles.cache.some(role => role.name === "safe"))
                    message.channel.send('. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　.　　　.　')
                  message.channel.send('。 　　.　　　.　　　 　　.　　. 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。')
                  message.channel.send('   . 　。　　　　•　 　ﾟ　　。 　　.　　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　')
                  message.channel.send(`   　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。 ${pingmember.user.tag} was an imposter    。　. 　ඞ   ,    。   .  •　 　*`)
                  message.channel.send('。 　　.　 　　.　　　 　　.　　　　　。　　 。　. 　.　　 。　。 　　. 　.  。　. 　.　　 。　。 　 。　.  .')
                  message.channel.send('   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•　 　ﾟ　　。   . 　。　　　　•')
                  message.channel.send('.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　.　　　　　。　　 。　. 　.　　 。　。 　　. 　. 　ﾟ     .  .').then(client.user.setActivity(`${pingmember.user.tag} was successfully ejected: User was an imposter`)).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.5") }, 8000))
                  if (pingmember.roles.cache.some(r => r.name == "bed")) {
                    message.channel.send("Since you had a bed, you were able to prevent becoming a ghost by respawning.").then(pingmember.roles.remove(SUS))
                  } else { pingmember.roles.add(SUS) }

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
    }, 30000);
  }
}

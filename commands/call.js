const talkedRecently = new Set()
const Discord = require('discord.js')
module.exports = {
  name: 'call',
  description: "call a memmber by pingin them or by using their goven role phonenumber",
  execute(message, args, client) {
    const messageArgs = args.join(" ")
    const pingmember = message.mentions.members.first()
    const blockmember = message.mentions.members.first()
    const author = message.member.user
    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Can you shut the fudge up for like 30 seconds and stop trying to call people so much. before you get blocked....`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'broke')) {
        message.channel.send('You cant call people because you dont even have a squillyphone. Gosh dang')
      } else {
        if (message.guild.roles.cache.find(role => role.name === "ongoing")) {
          message.channel.send(`There is already a call in session. Other calls cannot be made ***until***  __the recipients either **hangs up** the call__, or if a reciever __**declines**__ an incoming call`)

        } else {
          if (message.content === "-call") {
            message.channel.send(`Who you gonna call? ...No one i guess. (You have to ping the person to initiate a call)`)


          } else {
            if (message.member.roles.cache.some(r => r.name === "call")) {
              message.channel.send(`You have yet to hang up the line. Make sure you remember to use -hangup after a call has ended`)


            } else {
              if (message.member.roles.cache.some(role => role.name === `${messageArgs}`)) {
                message.channel.send("This caller ID is assigned to yourself. You cannot call yourself")


              } else if (pingmember == message.author.id) {
                message.channel.send(`${message.member.user} hey buddy. You cant call yourself`)


              } else {
                if (message.guild.roles.cache.find(role => role.name === "broke").members.forEach((member) => { member.roles.cache.some(r => r.name === "broke") })) {
                  message.channel.send(`you cannot call this user. They do not have a squillyphone`)


                  //Phone Number
                  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                } else {
                  if (message.guild.roles.cache.find(role => role.name === `${messageArgs}`)) {
                    message.channel.send("Phone Number Identified")
                    message.channel.send(`Calling <${messageArgs}> (allmoooossststt finished with the tings))`)
                    let role = message.guild.roles.cache.find(role => role.name === "call")
                    let incoming = message.guild.roles.cache.find(role => role.name === 'incoming')
                    const CallRole = new Discord.MessageEmbed()
                      .setTitle(`Call initiated`)
                      .setDescription(`${messageArgs}`)
                      .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
                      .setColor(`#00FF00`)
                      .addFields(
                        { name: "Call Initiated By User", value: `${message.member.user}`, inline: true },
                        { name: " To ", value: `=>`, inline: true },
                        { name: "Caller ID", value: `<@${messageArgs}>`, inline: true }
                      )
                      .setFooter(`Awaiting responce from Caller ID ${messageArgs}... Call initiated at`)
                      .setTimestamp(Date.now())

                    const CallRoleUN = new Discord.MessageEmbed()
                      .setTitle(`Call Declined`)
                      .setDescription(`${messageArgs} did not answer within 10 seconds of the call's initiation, or was already in a pre-existing call`)
                      .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
                      .setColor(`#FF0000`)
                      .addFields(
                        { name: "Call Initiated By User", value: `${message.member.user}`, inline: true },
                        { name: " To ", value: `=>`, inline: true },
                        { name: "Caller ID", value: `<@${messageArgs}>`, inline: true }
                      )
                      .setFooter(`Responce not recieved. Caller ID ${messageArgs} either did not respond in time, or was already in a pre-existing call. Call Ended at`)
                      .setTimestamp(Date.now())
                    //TEST
                    const phonenumber = message.member.roles.cache.find(r => r.name == `${messageArgs}`)

                    let incomingCall = new Set()


                    message.member.roles.add(role)
                    message.guild.roles.cache.find(role => role.name == `${messageArgs}`).members.forEach((member) => { })
                    message.guild.roles.cache.find(role => role.name == `${messageArgs}`).members.forEach((member) => { member.send(`${message.member.user.tag} is trying to call you!`) })
                    message.channel.send(CallRole)
                    message.guild.roles.create({
                      data: {
                        name: "ongoing",
                        color: 'BLUE'
                      },
                      reason: "this role has been created to prevent other from initiating calls while there is already one in session"
                    })

                    setTimeout(function() { if (!message.guild.roles.cache.some(r => r.name === "SESSION")) { message.guild.roles.cache.find(role => role.name === "ongoing").delete(); } }, 10300)
                    setTimeout(function() { if (!message.guild.roles.cache.some(r => r.name === "SESSION")) { message.channel.send(CallRoleUN); } }, 10400)
                    setTimeout(function() { if (!message.guild.roles.cache.some(r => r.name === "SESSION")) { message.guild.roles.cache.find(role => role.name === `${messageArgs}`).members.forEach((member) => { if (member.roles.cache.some(role => role.name === `${messageArgs}`)) { member.send(`You missed a call from ${message.member.user.tag}!`) } }) } }, 10400)
                    setTimeout(function() { if (!message.guild.roles.cache.some(r => r.name === "SESSION")) { message.guild.roles.cache.find(role => role.name === "call").members.forEach((member) => { member.roles.remove(role).then(member.roles.remove(incoming)); }); } }, 10400)




                    //Ping CAlll
                    ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+

                  } else if (pingmember.roles.cache.some(r => r.name == `blocked:${message.member.user.tag}`)) {
                    message.channel.send("You cannot call this person as this person has blocked you!")

                  } else if (message.member.roles.cache.some(r => r.name == `blocked:${pingmember.user.tag}`)) {
                    message.channel.send("You cannot call someone you have blocked!")

                  } else {
                    if (pingmember) {
                      message.channel.send("User Identified").then(setTimeout(function() { message.channel.send(`Calling ${pingmember}`) }))


                      const role = message.guild.roles.cache.find(role => role.name === "call")
                      const cown = message.guild.roles.cache.find(role => role.name === "cown")

                      const CallPing = new Discord.MessageEmbed()
                        .setTitle(`Call initiated`)
                        .setDescription(`${pingmember}`)
                        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
                        .setColor(`#00FF00`)
                        .addFields(
                          { name: "Call Initiated By User", value: `${message.member.user}`, inline: true },
                          { name: " To ", value: `=>`, inline: true },
                          { name: "Caller ID", value: `${pingmember}`, inline: true }
                        )
                        .setFooter(`Awaiting responce from Caller ${pingmember.tag}... Call initiated at`)
                        .setTimestamp(Date.now())

                      const CallPingUN = new Discord.MessageEmbed()
                        .setTitle(`Call Declined`)
                        .setDescription(`${pingmember} either did not answer within 10 seconds of the call's initiation, declined the call, or did not end the line of a pre-existing call`)
                        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
                        .setColor(`#FF0000`)
                        .addFields(
                          { name: "Call Initiated By User", value: `${message.member.user}`, inline: true },
                          { name: " To ", value: `=>`, inline: true },
                          { name: "Caller ID", value: `${pingmember}`, inline: true }
                        )
                        .setFooter(`Caller ID ${pingmember.tag} Did not respond in time. Call Ended at`)
                        .setTimestamp(Date.now())

                      const incoming = message.guild.roles.cache.find(role => role.name == 'incoming')
                      const In = message.guild.roles.cache.find(role => role.name == 'in')
                      message.member.roles.add(role)
                      pingmember.roles.add(incoming)
                      message.member.roles.add(cown)
                      message.channel.send(CallPing)
                      message.guild.roles.create({
                        data: {
                          name: "ongoing",
                          color: 'BLUE'
                        },
                        reason: "this role has been created to prevent other from initiating calls while there is already one in session"
                      })

                      setTimeout(function() { if (!message.guild.roles.cache.some(r => r.name === "SESSION")) { try { message.guild.roles.cache.find(role => role.name === "ongoing").delete(); } catch (error) { } } }, 10500)
                      setTimeout(function() { if (!message.guild.roles.cache.some(r => r.name === "SESSION")) { message.channel.send(CallPingUN); } }, 10500)
                      setTimeout(function() { if (!message.guild.roles.cache.some(r => r.name === "SESSION")) { message.guild.roles.cache.find(role => role.name === "call").members.forEach((member) => { member.roles.remove(role); member.roles.remove(incoming); member.roles.remove(cown); }); } }, 10000)
                      setTimeout(function() { if (!message.guild.roles.cache.some(r => r.name === "SESSION")) { message.member.roles.remove(cown); message.member.roles.remove(role); } }, 10000)
                      setTimeout(function() { if (!message.guild.roles.cache.some(r => r.name === "SESSION")) { try { pingmember.roles.remove(incoming); } catch (error) { return } } }, 10000)
                      setTimeout(function() { if (!message.guild.roles.cache.some(r => r.name === "SESSION")) { try { pingmember.roles.remove(In); } catch (error) { return } } }, 10000)

                    } else {
                      message.channel.send(`unidentified number "${messageArgs}".`);
                    }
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
          }
        }
      }
    }
  }
}

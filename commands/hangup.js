const Discord = require('discord.js');
const cmute = require('./cmute');

const talkedRecently = new Set()
module.exports = {
  name: 'hangup',
  description: "this is a ping command!",
  execute(message, args, client) {
    const call = message.guild.roles.cache.find(role => role.name == "call")
    const In = message.guild.roles.cache.find(role => role.name == "in")
    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`So like... Dont spam this please.`);
    } else if (message.member.roles.cache.some(r => r.name === "incoming")) {
      message.channel.send("You cannot use this command to decline an incoming call. Use '-decline' to decline an incoming call.")
    } else if (message.member.roles.cache.some(r => r.name === "call") & message.member.roles.cache.some(r => r.name != "in")) {
      const During1 = message.guild.roles.cache.find(role => role.name === "in")
      message.member.roles.add(During1)



      const hangup2 = new Discord.MessageEmbed()
        .setTitle("Call Ended")
        .setDescription(`${message.member.user} left the call`)
        .setColor("#FF0000")
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .addFields(
          { name: "Call Status", value: "Disconnected" }
        )
        .setFooter('This user left the call at')
        .setTimestamp(Date.now())


      const Bandwidth = new Discord.MessageEmbed()
        .setTitle("Call Ended")
        .setDescription(`The remaining player has been Bandwidth Patrolled from the call due to them being the only user left.`)
        .setColor("#FF0000")
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .addFields(
          { name: "Call Status", value: "Disconnected: Other calls can now be made" }
        )
        .setFooter('This user was disconnected from the call at')
        .setTimestamp(Date.now())




      message.channel.send(hangup2)
      let During = message.guild.roles.cache.find(role => role.name == "call")
      let cown = message.guild.roles.cache.find(role => role.name == "cown")
      let cmute = message.guild.roles.cache.find(role => role.name == "cmute")
      message.channel.send("You have left the call");
      if (message.member.roles.cache.some(r => r.name == "cown")) { message.member.roles.remove(cown) };
      if (message.member.roles.cache.some(r => r.name == "cmute")) { message.member.roles.remove(cmute) }



      console.log(call.members.size)
      if (call.members.size <= 1) {
        try { message.channel.send(Bandwidth).then(message.guild.roles.cache.find(r => r.name == "in").members.forEach((member) => { member.roles.remove(In) })).then(message.guild.roles.cache.find(r => r.name == "call").members.forEach((member) => { member.roles.remove(call) })).then(message.guild.roles.cache.find(r => r.name == "ongoing").delete()).then(message.guild.roles.cache.find(r => r.name == "SESSION").delete()) } catch (error) { return }

      }


      setTimeout(function() {
        message.member.roles.remove(During)
        message.member.roles.remove(During1)
      }, 3000)




    } else if (message.member.roles.cache.some(r => r.name === "in") & message.member.roles.cache.some(r => r.name !== "call")) {


      const hangup21 = new Discord.MessageEmbed()
        .setTitle("Call Ended")
        .setDescription(`${message.member.user} left the call`)
        .setColor("#FF0000")
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .addFields(
          { name: "Call Status", value: "Left" }
        )
        .setFooter('This user left the call at')
        .setTimestamp(Date.now())


      const Bandwidth1 = new Discord.MessageEmbed()
        .setTitle("Call Ended")
        .setDescription(`The remaining player has been Bandwidth Patrolled from the call due to them being the only user left.`)
        .setColor("#FF0000")
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .addFields(
          { name: "Call Status", value: "Disconnected: Other calls can now be made" }
        )
        .setFooter('This user was disconnected from the call at')
        .setTimestamp(Date.now())



      message.channel.send(hangup21)
      const IN = message.guild.roles.cache.find(r => r.name == "in")
      let During = message.guild.roles.cache.find(role => role.name == "call")
      let cown = message.guild.roles.cache.find(role => role.name == "cown")
      let cmute = message.guild.roles.cache.find(role => role.name == "cmute")
      message.channel.send("You have left the call");
      if (message.member.roles.cache.some(r => r.name == "cown")) { message.member.roles.remove(cown) };
      if (message.member.roles.cache.some(r => r.name == "cmute")) { message.member.roles.remove(cmute) }
      try { message.member.roles.remove(IN) } catch (error) { return }

    } else if (message.member.roles.cache.some(r => r.name === "call") & message.member.roles.cache.some(r => r.name == "in")) {
      const During1 = message.guild.roles.cache.find(role => role.name === "in")
      message.member.roles.add(During1)



      const hangup2 = new Discord.MessageEmbed()
        .setTitle("Call Ended")
        .setDescription(`${message.member.user} left the call`)
        .setColor("#FF0000")
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .addFields(
          { name: "Call Status", value: "Disconnected" }
        )
        .setFooter('This user left the call at')
        .setTimestamp(Date.now())


      const Bandwidth = new Discord.MessageEmbed()
        .setTitle("Call Ended")
        .setDescription(`The remaining player has been Bandwidth Patrolled from the call due to them being the only user left.`)
        .setColor("#FF0000")
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .addFields(
          { name: "Call Status", value: "Disconnected: Other calls can now be made" }
        )
        .setFooter('This user was disconnected from the call at')
        .setTimestamp(Date.now())




      message.channel.send(hangup2)
      let During = message.guild.roles.cache.find(role => role.name == "call")
      let cown = message.guild.roles.cache.find(role => role.name == "cown")
      let cmute = message.guild.roles.cache.find(role => role.name == "cmute")
      message.channel.send("You have left the call");
      if (message.member.roles.cache.some(r => r.name == "cown")) { message.member.roles.remove(cown) };
      if (message.member.roles.cache.some(r => r.name == "cmute")) { message.member.roles.remove(cmute) }


      console.log(call.members.size)
      if (call.members.size <= 1) {
        try { message.channel.send(Bandwidth).then(message.guild.roles.cache.find(r => r.name == "in").members.forEach((member) => { member.roles.remove(In) })).then(message.guild.roles.cache.find(r => r.name == "call").members.forEach((member) => { member.roles.remove(call) })).then(message.guild.roles.cache.find(r => r.name == "ongoing").delete()).then(message.guild.roles.cache.find(r => r.name == "SESSION").delete()) } catch (error) { return }
      }


      setTimeout(function() {
        message.member.roles.remove(During)
        message.member.roles.remove(During1)
      }, 3000)



    } else {
      const IN = message.guild.roles.cache.find(r => r.name == "in")
      message.channel.send("You are not in a call right now")
      try { message.member.roles.remove(IN) } catch (error) { message.channel.send("an unforseen even has occured") }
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


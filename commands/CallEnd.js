const Discord = require("discord.js")

const talkedRecently = new Set()
module.exports = {
  name: 'cend',
  description: "this is a ping command!",
  execute(message, args) {
    let endarg = args[1]
    let reason = args.slice(1).join(' ')




    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Youve already ended the call.`);

    } else if (message.member.roles.cache.some(r => r.name === "cown")) {
      message.channel.send("Ending the call...")


      const cendR = new Discord.MessageEmbed()
        .setTitle(`Call ended`)
        .setColor("FF0000")
        .setDescription("The owner of the call has ended the call")
        .addFields(
          { name: "Call owner", value: `${message.member.user}`, inline: true },
          { name: "Reason", value: `"${reason}"`, inline: true }
        )
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")


      const cend = new Discord.MessageEmbed()
        .setTitle(`Call ended`)
        .setColor("FF0000")
        .setDescription("The owner of the call has ended the call")
        .addFields(
          { name: "Call owner", value: `${message.member.user}`, inline: true }
        )
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")




      if (args[1]) {
        const During = message.guild.roles.cache.find(role => role.name === "in")
        const During1 = message.guild.roles.cache.find(role => role.name === "call")
        const cown = message.guild.roles.cache.find(role => role.name === "cown")
        message.guild.roles.cache.find(role => role.name === `in`).members.forEach((member) => { member.roles.remove(During) })
        message.guild.roles.cache.find(role => role.name === `call`).members.forEach((member) => { member.roles.remove(During1) })
        message.guild.roles.cache.find(role => role.name === "SESSION").delete()
        message.guild.roles.cache.find(role => role.name === "ongoing").delete()
        message.member.roles.remove(cown)
        message.channel.send(cendR).then(message.delete());

      } else if (!endarg || !reason) {
        const cown = message.guild.roles.cache.find(role => role.name === "cown")
        const During = message.guild.roles.cache.find(role => role.name === "in")
        const During1 = message.guild.roles.cache.find(role => role.name === "call")
        message.guild.roles.cache.find(role => role.name === `in`).members.forEach((member) => { member.roles.remove(During) })
        message.guild.roles.cache.find(role => role.name === `call`).members.forEach((member) => { member.roles.remove(During1) })
        message.guild.roles.cache.find(role => role.name === "ongoing").delete()
        try { message.guild.roles.cache.find(role => role.name === "SESSION").delete() } catch (error) { }
        message.member.roles.remove(cown)
        message.channel.send(cend).then(message.delete());
      }

    } else {
      message.channel.send("You are not allowed to send this command")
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



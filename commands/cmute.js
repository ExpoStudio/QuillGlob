const Discord = require("discord.js")

const talkedRecently = new Set()
module.exports = {
  name: 'cmute',
  description: "this is a ping command!",
  execute(message, args) {
    let mutemember = message.mentions.members.first()
    let muteargs = args[2]
    let reason = args.slice(2).join(' ')




    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Chill tfriq out. Gosh dang man. (10)`).then(message.delete());

    } else if (mutemember == null) {
      message.channel.send(`Unidentified User`)

    } else if (mutemember.roles.cache.some(r => r.name == "cmute")) {

      message.channel.send("This user has already been muted")

    } else if (!mutemember.roles.cache.some(r => r.name == "in") || !mutemember.roles.cache.some(r => r.name == "call")) {
      message.channel.send("This member isnt in a call")
    } else if (message.member.roles.cache.some(r => r.name === "cown")) {


      if (args[2]) {
        const muteR = new Discord.MessageEmbed()
          .setTitle("User has been successfully muted")
          .setDescription(`The Owner of the call has muted ${mutemember}`)
          .addFields(
            { name: "Call Owner", value: `${message.member.user}`, inline: true },
            { name: "Affected User", value: `${mutemember}`, inline: true },
            { name: "Reason", value: `${reason}`, inline: true }
          )
          .setColor(`#FFF000`)
          .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
          .setFooter("This command was executed")
          .setTimestamp(Date.now())



        const mute = message.guild.roles.cache.find(role => role.name === "cmute")
        mutemember.roles.add(mute)
        message.channel.send(muteR).then(message.delete())
      } else if (!muteargs || mutemember) {

        const mute2 = new Discord.MessageEmbed()
          .setTitle("User has been successfully muted")
          .setDescription(`The Owner of the call has muted ${mutemember}`)
          .addFields(
            { name: "Call Owner", value: `${message.member.user}`, inline: true },
            { name: "Affected User", value: `${mutemember}`, inline: true },
            { name: "Reason", value: `Null. Call owner did not provide a reason`, inline: true }
          )
          .setColor(`#FFF000`)
          .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
          .setFooter("This command was executed]")
          .setTimestamp(Date.now())


        const mute = message.guild.roles.cache.find(role => role.name === "cmute")
        mutemember.roles.add(mute)
        message.channel.send(mute2).then(message.delete())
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




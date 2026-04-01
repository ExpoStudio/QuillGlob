const Discord = require("discord.js")

const talkedRecently = new Set()
module.exports = {
  name: 'ckick',
  description: "this is a ping command!",
  execute(message, args) {
    let kickmember = message.mentions.members.first()
    let kickargs = args[1]
    let reason = args.slice(1).join(' ')
    const call = message.guild.roles.cache.find(role => role.name == "call")



    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Did someone post a meme in GENERAL????? Chill out man (10)`);

    } else if (kickmember == null) {
      message.channel.send(`Unidentified User`)




    } else if (!kickmember.roles.cache.some(r => r.name == "in") || !kickmember.roles.cache.some(r => r.name == "call")) {
      message.channel.send("This member has either already been kicked from the call, or this user is not even in a call")
    } else if (message.member.roles.cache.some(r => r.name === "cown")) {



    } if (!args[1]) {
      message.channel.send("But Why though? You need to provide a reason").then(console.log("mesage"));
      return

    } if (args[1]) {
      const During1 = message.guild.roles.cache.find(role => role.name == "in")
      kickmember.roles.add(During1)

      const kickR = new Discord.MessageEmbed()
        .setTitle("User has been successfully kicked")
        .setDescription(`The Owner of the call has removed ${kickmember} from the call`)
        .addFields(
          { name: "Call Owner", value: `${message.member.user}`, inline: true },
          { name: "Affected User", value: `${kickmember}`, inline: true },
          { name: "Reason", value: `"${reason}"`, inline: true }
        )
        .setColor(`#FFF000`)
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .setFooter("This command was executed")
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
      console.log(call.members.size)
      let During = message.guild.roles.cache.find(role => role.name == "call")

      message.channel.send(kickR)
      let cmute = message.guild.roles.cache.find(role => role.name == "cmute")
      message.channel.send("Dont worry, you can still join back if you want")
      if (kickmember.roles.cache.some(r => r.name == "cmute")) { kickmember.roles.remove(cmute) }
      kickmember.roles.remove(During)
      kickmember.roles.remove(During1)
      if (call.members.size == 1) {
        try { message.channel.send(Bandwidth).then(message.guild.roles.cache.find(r => r.name == "SESSION").delete()).then(message.guild.roles.cache.find(r => r.name == "call").members.forEach((member) => { member.roles.remove(During1) })).then(message.guild.roles.cache.find(r => r.name == "in").members.forEach((member) => { member.roles.remove(During) })).then(message.guild.roles.cache.find(r => r.name == "ongoing").delete()).then(message.member.roles.remove(During1)) } catch (error) { return }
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




const Discord = require('discord.js');

const talkedRecently = new Set()
module.exports = {
  name: 'answer',
  description: "this is a ping command!",
  execute(message, args, client) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`So like... Dont spam this please.`);
    } else if (!message.member.roles.cache.some(r => r.name === "incoming")) {
      message.channel.send("You arent even being called right now you idiot")
    } else if (message.member.roles.cache.some(r => r.name === "broke")) {
      message.channel.send("You cannot answer a call because you do not have a squilly phone")
    } else if (message.guild.roles.cache.find(r => r.name !== "ongoing") & message.member.roles.cache.some(r => r.name == "incoming")) {
      message.channel.send("you are not being called")
      const During1 = message.guild.roles.cache.find(role => role.name === "incoming")
      try { message.member.roles.remove(During1) } catch (error) { message.channel.send("Unsuccessfully removed") }
    } else if (message.member.roles.cache.some(r => r.name === "in")) {
      message.channel.send("This recipient cannot answer any calls because they are either already in a call, or they have yet to end the line on a pre-existing call. If you were in a pre-existing call, make sure to use -hangup to leave it.").then(message.delete())
    } else if (message.member.roles.cache.some(r => r.name == "incoming")) {


      const answer = new Discord.MessageEmbed()
        .setTitle("Call Started...")
        .setDescription(`${message.member.user} answered the phone! Use the "-respond (insert message here)" to respond in the call`)
        .setColor("#FFF000n")
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .addFields(
          { name: "Call Status", value: "Other calls cannot be made until this one is finished" }
        )
        .setFooter('This call started at')
        .setTimestamp(Date.now())
      message.channel.send("A call has started... and ***YOU***  Can join it! Use '-joincall' or '-join' to join an ongoing call. To leave the call, use '-leavecall', '-hangup', or '-leave'. If there is only one person left in the call, they will be disconnected!")

      message.guild.roles.create({
        data: {
          name: "SESSION",
          color: 'RED'
        }
      })


      const During = message.guild.roles.cache.find(role => role.name === "in")
      const During1 = message.guild.roles.cache.find(role => role.name === "incoming")
      const During2 = message.guild.roles.cache.find(role => role.name === "call")
      message.guild.roles.cache.find(r => r.name === "call").members.forEach((member) => { if (member.roles.cache.some(r => r.name === "call")) { member.roles.add(During) } });
      message.guild.roles.cache.find(role => role.name === "incoming").members.forEach((member) => { if (member.roles.cache.some(r => r.name === "incoming")) { message.channel.send(answer); member.roles.add(During); member.roles.add(During2); member.roles.remove(During1); } })


    } else {
      const During1 = message.guild.roles.cache.find(role => role.name === "incoming")
      try { message.member.roles.remove(During1) } catch (error) { }
      message.channel.send("The call has already been declined")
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



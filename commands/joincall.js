const Discord = require('discord.js');

const talkedRecently = new Set()
module.exports = {
  name: 'joincall',
  description: "this is a ping command!",
  execute(message, args, client) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Dont you fricken dare`);
    } else if (message.member.roles.cache.some(r => r.name === "broke")) {
      message.channel.send("You... do not have... a squillyphone. You need... to go... mining. (-barter)")
    } else if (message.member.roles.cache.some(r => r.name === "foul")) {
      message.channel.send("I dont like you. You said something in the call and thus have been prevented from using calls. Sit tf down kid")
    } else if (message.member.roles.cache.some(r => r.name === "in")) {
      message.channel.send("You cannot join this call because you are either already in a call, or You have yet to end the line on a pre-existing call. If you were in a pre-existing call, make sure to use -hangup to leave it.").then(message.delete())
    } else if (message.member.roles.cache.some(r => r.name === "incoming")) {
      message.channel.send("This is not how you join a call. Use -answer to join an incoming call. Use -joincall when there is already an ongoing call")
    } else if (message.guild.roles.cache.find(r => r.name == "SESSION")) {



      const answer = new Discord.MessageEmbed()
        .setTitle("User has joined the Call")
        .setDescription(`${message.member.user} Joined the Call! Use -respond (insert message here) to talk in the call`)
        .setColor("#FFF000")
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .addFields(
          { name: "Call Status", value: "Other calls cannot be made until this one is finished" }
        )
        .setFooter('This call started at')
        .setTimestamp(Date.now())


      const During = message.guild.roles.cache.find(role => role.name === "in")
      const During2 = message.guild.roles.cache.find(role => role.name === "call")
      message.member.roles.add(During2)
      message.member.roles.add(During)
      message.channel.send(answer)


    }
    else {
      message.channel.send("Where the call at??? There is no ongoing call for you to join").then(message.delete())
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



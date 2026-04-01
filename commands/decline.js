const Discord = require('discord.js');

const talkedRecently = new Set()
module.exports = {
  name: 'decline',
  description: "decine on the boise",
  execute(message, args, client) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`So like. Youve already use this within the past 10 seconds`);
    } else if (!message.member.roles.cache.some(r => r.name === "incoming")) {
      message.channel.send("You are not even being called right now you idiot")
    } else if (message.member.roles.cache.some(r => r.name === "in")) {
      message.channel.send("wh--... wtf!? You cant decline a call. You literally answered it. If you wish to end the call, use -hangup")
    } else if (message.member.roles.cache.some(r => r.name === "incoming")) {
      message.channel.send("ooooohh dyaaaannnngggg. They done declined your call bwoayy")



      const answer = new Discord.MessageEmbed()
        .setTitle("Call Declined...")
        .setDescription(`${message.member.user} didnt want to talk!`)
        .setColor("#FF0000")
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .setTimestamp(Date.now())


      const During = message.guild.roles.cache.find(role => role.name === "call")
      const In = message.guild.roles.cache.find(role => role.name === "in")
      const During1 = message.guild.roles.cache.find(role => role.name === "incoming")
      message.guild.roles.cache.find(role => role.name === "incoming").members.forEach((member) => { if (member.roles.cache.some(r => r.name === "incoming")) { member.roles.remove(During); message.channel.send(answer); member.roles.remove(During1); try { member.roles.remove(In) } catch (error) { return } } })
      try { message.guild.roles.cache.find(r => r.name === "ongoing").delete() }
      catch (error) { console.log("Unable to Remove Session Role") }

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



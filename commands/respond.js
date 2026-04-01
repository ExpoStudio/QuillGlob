const Discord = require('discord.js');
const talkedRecently = new Set()
module.exports = {
  name: 'respond',
  description: "this is a ping command!",
  execute(message, args, client) {

    const Incall = message.guild.roles.cache.find(r => r.name === "in")
    const call = message.guild.roles.cache.find(r => r.name === "call")
    if (talkedRecently.has(message.author.id)) {
      message.channel.send("Please wait within a 3 second time frame to send another message through the call")
    } else if (message.member.roles.cache.some(r => r.name === "cmute")) {
      message.channel.send("Hey buddy. The owner of the call has muted you, therefore you are unable to speak in the call until you are unmuted").then(message.delete())
    } else if (message.member.roles.cache.some(r => r.name === "call") & message.guild.roles.cache.find(r => r.name !== "SESSION")) {
      message.channel.send("The call you tried responding to has ended. Use -hangup to leave it.").then(message.delete())
    } else if (message.member.roles.cache.some(r => r.name === "incoming")) {
      message.channel.send("you acctually have to answer the call first before you respond to anything").then(message.delete())
    }  else if (!messageArgs) {
      message.channel.send("you cant respawn with nothing..").then(message.delete())
    }else if (message.member.roles.cache.some(r => r.name === "in")) {
      const messageArgs = args.join(" ")
      const respond = new Discord.MessageEmbed()
        .setTitle(`${message.member.user.tag} Says...`)
        .setDescription(`"${messageArgs}"`)
        .setColor(message.member.displayHexColor)
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .addFields(
          { name: "Call Status", value: "Ongoing..." }
        )
        .setFooter('This responce was recorded at')
        .setTimestamp(Date.now())


      const embedArgs = new Discord.MessageEmbed()
        .setTitle(`${message.member.user.tag} Says...`)
        .setDescription(`${messageArgs}`)
        .setColor(message.member.displayHexColor)
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .addFields(
          { name: "Call Status", value: "Ongoing..." }
        )
        .setImage(`${messageArgs}`)
        .setFooter("Remember, Message Embed Videos can't be sent in call responses!")
        .setTimestamp(Date.now())


      if (messageArgs.startsWith('https://')) {
        try { message.channel.send(embedArgs).then(message.delete()).then(console.log("embed")) } catch (error) { console.log("This inot woeingk").then(message.channel.send(respond)) }
      } else {
        message.channel.send(respond).then(message.delete())
      }


    } else if (message.member.roles.cache.some(r => r.name === "call") & message.member.roles.cache.some(r => r.name === "cown")) {
      message.channel.send(`The owner of the call, ${message.member.user}, has been initialized. You are now able to send messages in the call, and Perform admin permissions, such as kicking (-ckick), muting (-cmute), unmuting (-cunmute), and ending the call (-endcall).`).then(message.member.roles.add(Incall)).then(message.delete())

    } else {
      message.channel.send("You arent even in call or being called idiot").then(message.delete());
    }



    // the user can type the command ... your command code goes here :)

    // Adds the user to the set so that they can't talk for a minute
    talkedRecently.add(message.author.id);
    setTimeout(() => {
      // Removes the user from the set after a minute
      talkedRecently.delete(message.author.id);
    }, 3000);
  }
}


const Discord = require("discord.js")

const talkedRecently = new Set()
module.exports = {
  name: 'cunblock',
  description: "this is a ping command!",
  execute(message, args) {
    const unblockmember = message.mentions.members.first()
    const reason = args.slice(1).join(' ')
    const unblockargs = args[1]

    console.log(`${unblockmember}`)

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Could you chill the frick out for 5 seconds!?`);

    } else if (unblockmember == null) {
      message.channel.send(`Unidentified User: Remember that you need to specify what user you are trying to unblock.`)


    } else if (unblockmember == message.author.id) {
      message.channel.send(`You cannot unblock yourself`)

    } else if (!args[1]) {
      message.channel.send("You provided a reason to block this user, so provide a reason to unblock this user. Why? Because I'm annoying like that!").then(console.log("mesage"));
      return

    } else {
      if (args[1]) {
        if (unblockmember.roles.cache.some(r => r.name == `blocked:<@${message.author.id}>`)) {
          message.channel.send("You cant unblock this person, They have to unblock you!").then(message.delete());
          return;



        } else if (message.member.roles.cache.some(r => r.name == `blocked:${unblockmember}`)) {
          message.channel.send("So... what changed your mind?")

        } else if (message.member.roles.cache.some(r => r.name != `blocked:${unblockmember}`)) {
          message.channel.send("You do not have this user blocked!")
          return;

        } if (unblockmember || unblockargs) {

          const unblocked = new Discord.MessageEmbed()
            .setTitle("TROLLS, DONT GET BLOCKED!")
            .setDescription(`${message.member.user.tag} has ***UNBLOCKED*** ${unblockmember}`)
            .addFields(
              { name: "Affected User", value: `${unblockmember}: This user can call you once again!`, inline: true },
              { name: "Reason", value: `"${reason}"`, inline: true }
            )
            .setColor(`#FFFF00`)
            .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
            .setFooter("This command was executed")
            .setTimestamp(Date.now())

          const unblockedrole = message.guild.roles.cache.find(role => role.name === `blocked:${unblockmember}`)
          try { message.channel.send(unblocked).then(message.delete()).then(message.member.roles.remove(unblockedrole)) } catch (error) {
            message.channel.send("The block role isnt being added")

          }
        } else { message.channel.send("What are you even talking about kid!?") }
      }

      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 5000);

    }
  }
}



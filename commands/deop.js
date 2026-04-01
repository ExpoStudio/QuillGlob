const talkedRecently = new Set()
module.exports = {
  name: 'deop',
  description: "this is a ping command!",
  execute(message, args, client) {
    const pingmember = message.mentions.members.first()
    const opped = message.guild.roles.cache.find(r => r.name == "opped")


    if (talkedRecently.has(message.author.id)) {
      return;
    }
    if (`${message.member}` !== "<@725868682659495977>") {
      message.channel.send("You do not have permissions to execute this command. You are not the developer")
    } else if (`${message.member}` == "<@725868682659495977>") {
      if (!pingmember) {
        message.channel.send("Ping the person you want to execute this command on")
        return;
      } else if (pingmember == undefined) {
        message.channel.send("This is not a valid player")
      } else if (pingmember == message.member) {
        message.channel.send("lol so you want to deop yourself? Well now you cant get it back lol.").then(pingmember.roles.remove(opped))
      } else if (pingmember) {
        try {
          message.channel.send(`Successfully deopped user ${pingmember}. They can no longer perform certain operator commands`).then(pingmember.roles.add(opped))
        } catch (error) { message.channel.send("This user is not opped") }
      } else {
        message.react("<:what:954475719994523709>")
      }
      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 2000);
    }
  }
}




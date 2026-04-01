const talkedRecently = new Set()
module.exports = {
  name: 'op',
  description: "this is a ping command!",
  execute(message, args, client) {

    const owner = "<@725868682659495977>"
    const pingmember = message.mentions.members.first()
    const opped = message.guild.roles.cache.find(r => r.name == "opped")

    if (talkedRecently.has(message.author.id)) {
      return;
    }
    if (`${message.member}` !== owner) {
      message.channel.send("You do not have permissions to execute this command; You are not the developer.")
    } else if (`${message.member}` == owner) {
      if (!pingmember) {
        message.channel.send("Ping the person you want to execute this command on")
        return;
      } else if (pingmember == undefined) {
        message.channel.send("This is not a valid player")
      } else if (pingmember == message.member) {
        message.channel.send("You cannot op yourself. You already have top permissions")
      } else if (pingmember) {
        try {
          message.channel.send(`Successfully opped user ${pingmember}. They can now perform special operator commands`).then(pingmember.roles.add(opped))
        } catch (error) { message.channel.send("This user is already opped") }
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




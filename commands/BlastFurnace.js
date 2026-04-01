const talkedRecently = new Set()

module.exports = {
  name: 'blast',
  description: "door",
  execute(message, args) {

    if (talkedRecently.has(message.author.id) & (message.member.roles.cache.some(role => role.name == "blast furnace"))) {
      message.channel.send(`You have already activated your blast furnace ability. This ability will run out 40 prior to initiation.`);

    } else {
      if (message.member.roles.cache.some(r => r.name === "broke")) {
        message.channel.send("You cannot use this ability because you do not have gold. use the -barter command to begin mining")
        talkedRecently.delete(message.author.id)
      } else if (message.member.roles.cache.some(role => role.name === 'blast furnace') & (message.content === '-barter')) {
        message.channel.send('Your ability is already activated')
      } else {
        const blast = message.guild.roles.cache.find(r => r.name === "blast furnace")
        message.channel.send("CRAFTING...").then(setTimeout(function() { message.channel.send(`${message.member.user}, YOU HAVE SUCCESSFULLY CRAFTED 'BLAST FURNACE'! Your smelting times have been cut in half for a short time!`) }), 4000).then((setTimeout(function() { message.member.roles.add(blast) }), 4500))

        // the user can type the command ... your command code goes here :)
      }
      const blast = message.guild.roles.cache.find(r => r.name === "blast furnace")
      // Adds the user to the set so that they can't talk for a minute

      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id); message.member.roles.remove(blast); message.channel.send(`${message.member.user}, Your blast furnace ability has run out! (unless you've already lost it)`)
      }, 40000)
    }
  }
}

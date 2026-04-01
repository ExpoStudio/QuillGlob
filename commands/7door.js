const talkedRecently = new Set()
module.exports = {
  name: '7door',
  description: "door",
  execute(message, args) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The door machine is broken (5)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'smashers') & (message.content === '-7door')) {
        message.channel.send('You especially... back off')

      } else {
        message.channel.send('The door machine is broken. Know your limits')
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


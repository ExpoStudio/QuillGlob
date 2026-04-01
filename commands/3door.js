const talkedRecently = new Set()
module.exports = {
  name: '3door',
  description: "door",
  execute(message, args) {


    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Nope. You cant open any doors right now (5)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'smashers') & (message.content === '-3door')) {
        message.channel.send('I already friqen said no :middle_finger: :middle_finger: :middle_finger:')

      } else {
        message.channel.send(':door: :door: :door:')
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



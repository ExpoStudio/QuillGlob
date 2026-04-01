const talkedRecently = new Set()
module.exports = {
  name: 'dip',
  description: "diproon",
  execute(message, args) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`You are tired. Wait (5)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'lol') || (message.content === '-e_dip')) {
        message.channel.send('lol you cant run :turtle:')

      } else {
        message.channel.send('<a:load2:800133096175173672>')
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




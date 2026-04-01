const talkedRecently = new Set()
module.exports = {
  name: 'e',
  description: "door",
  execute(message, args, client) {

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The ink is recharging`).then(client.user.setActivity("Unable to print: Ink is recharging")).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 3000));
    } else {
      if (message.member.roles.cache.some(role => role.name === 'Koopa') & (message.content === '-print>e')) {
        message.channel.send('Dude, you do realize that you were perminently banned from the E clan and from creating an E chain right? :middle_finger:').then(client.user.setActivity("Unable to print. User not allowed.")).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 2000))

      } else if (message.member.roles.cache.some(role => role.name === 'ink') && (!message.member.roles.cache.some(role => role.name === 'Koopa'))) {
        message.channel.send('PRINTING. . . . .').then(client.user.setActivity("Printing an Image: E"))
        message.channel.send('EEEEEEEEEEEEEEEEEEEEEEEE')
        message.channel.send('EEEEEEEEEEEEEEEEEEEEEEEE')
        message.channel.send('EEEEEEEEEEEEEEEEEEEEEEEE')
        message.channel.send('EEEEE')
        message.channel.send('EEEEE')
        message.channel.send('EEEEE')
        message.channel.send('EEEEE')
        message.channel.send('EEEEEEEEEEEEEEEEE')
        message.channel.send('EEEEEEEEEEEEEEEEE')
        message.channel.send('EEEEE')
        message.channel.send('EEEEE')
        message.channel.send('EEEEE')
        message.channel.send('EEEEE')
        message.channel.send('EEEEEEEEEEEEEEEEEEEEEEEEE')
        message.channel.send('EEEEEEEEEEEEEEEEEEEEEEEEE')
        message.channel.send('EEEEEEEEEEEEEEEEEEEEEEEEE')
        message.channel.send('Finished printing!').then(client.user.setActivity("Printing an Image: E")).then(setTimeout(function() { client.user.setActivity("Finished printing") }, 24000)).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 26000))

      } else {
        message.channel.send('Unable to print. No ink available.').then(client.user.setActivity("No ink available")).then(setTimeout(function() { client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4") }, 3000))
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



const talkedRecently = new Set()
module.exports = {
  name: 'printSUS',
  description: "bur ink",
  execute(message, args, client){ 

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The printer is recharching on ink. Wait for it. (20)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'ink')){
        message.channel.send('PRINTING. . . . .')
        message.channel.send('⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿')
        message.channel.send('⣿⣿⣿⣿⣿⣿⣿⡟⠛⠛⠛⡟⣿⣿⠛⡟⠛⠛⢛⡛⢿⡿⠛⣿⣿⣿⣿⣿⣿⣿')
        message.channel.send('⣿⣿⣿⣿⣿⣿⣿⣿⡇⢸⣿⡇⣉⣉⠄⡇⢈⣉⣹⣷⡄⢡⣾⣿⣿⣿⣿⣿⣿⣿')
        message.channel.send('⣿⣿⣿⣿⣿⣿⣿⣿⣧⣸⣿⣇⣿⣿⣀⣇⣈⣉⣉⣿⣇⣸⣿⣿⣿⣿⣿⣿⣿⣿')
        message.channel.send('⣿⣿⣿⣿⣿⣿⠛⣿⠟⢻⡿⢻⠛⣛⣛⣻⢛⣛⡛⢿⠛⣛⣛⣻⣿⣿⣿⣿⣿⣿')
        message.channel.send('⣿⣿⣿⣿⣿⣿⡇⠙⢰⡈⠇⣾⠄⣉⣉⣿⢈⣉⠁⣼⠄⣉⣉⣿⣿⣿⣿⣿⣿⣿')
        message.channel.send('⣿⣿⣿⣿⣿⣿⣿⣀⣾⣧⣰⣿⣀⣉⣉⣹⣸⣿⣦⣸⣀⣉⣉⣹⣿⣿⣿⣿⣿⣿')
        message.channel.send('⣿⣿⠟⠋⠉⠉⠉⠛⢿⣿⣿⠉⢹⣿⣿⣿⣿⡏⠉⣿⣿⠿⠋⠉⠉⠉⠙⢿⣿⣿')
        message.channel.send('⣿⡏⠄⢾⣿⣿⣿⡄⣀⣿⣿⠄⢸⣿⣿⣿⣿⡇⠄⣿⣿⠄⢰⣿⣿⣿⣆⣀⣿⣿')
        message.channel.send('⣿⣷⣄⡀⠉⠉⠛⠻⢿⣿⣿⠄⢸⣿⣿⣿⣿⡇⠄⣿⣿⣦⡀⠉⠉⠛⠻⢿⣿⣿')
        message.channel.send('⣿⠟⠻⣿⣿⣶⣶⡄⠄⢻⣿⠄⢸⣿⣿⣿⣿⠇⠄⣿⡟⠛⣿⣿⣷⣶⣤⠄⢹⣿')
        message.channel.send('⣿⣇⠄⠙⠻⠿⠟⠃⢀⣾⣿⣄⠈⠛⠿⠿⠛⠄⣰⣿⣧⡀⠙⠻⠿⠿⠋⠄⣼⣿')
        message.channel.send('⣿⣿⣿⣶⣤⣤⣤⣶⣿⣿⣿⣿⣷⣦⣤⣤⣴⣾⣿⣿⣿⣿⣶⣤⣤⣤⣶⣿⣿⣿')
        message.channel.send('Finished printing!').then(client.user.setActivity("Printing an Image: They Were Sus")).then(setTimeout(function(){client.user.setActivity("Finished printing")}, 16000)).then(setTimeout(function(){client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4")}, 18000))
      } else {
        message.channel.send('Unable to print. No ink available.').then(client.user.setActivity("Unable to print: No ink available")).then(setTimeout(function(){client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4")}, 2000))
      }
  

     // the user can type the command ... your command code goes here :)
    
    // Adds the user to the set so that they can't talk for a minute
    talkedRecently.add(message.author.id);
    setTimeout(() => {
    // Removes the user from the set after a minute
    talkedRecently.delete(message.author.id);
    }, 35000);
    }
  }
}


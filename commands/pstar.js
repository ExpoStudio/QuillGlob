const talkedRecently = new Set()
module.exports = {
  name: 'pstar',
  description: "bur ink",
  execute(message, args){ 

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`TThe printer is recharching on ink. Wait for it. (20)`).then(client.user.setActivity("Unable to print. Ink is recharging")).then(setTimeout(function(){client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4")}, 3000));
    } else {
      if (message.member.roles.cache.some(role => role.name === 'ink')){
        message.channel.send('PRINTING. . . . .')
        message.channel.send('⣿⣿⣿⣿⣿⣿⣿⣿⠿⠿⠿⠿⠿⠿⠿⠿⠿⠿⠿⠿⠿⠿⠿⣿⣿⠿⠿⠿⠿⢿⣿⣿⣿⣿⠿⠿⠿⠿⠿⠿⠿⠿⣿⣿⣿⣿⣿⣿')
        message.channel.send('⣿⣿⣿⣿⣿⣿⣿⢡⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡇⣿⢇⣿⣿⢿⣿⣇⢻⣿⣿⣿⢸⣿⣿⠿⠿⢿⣿⣷⣌⢿⣿⣿⣿⣿')
        message.channel.send('⣿⣿⣿⣿⣿⣿⣿⡸⣿⣿⣧⡲⣶⣶⣶⡆⣿⣿⡇⣶⣶⣶⣶⡏⣾⣿⡟⡌⣿⣿⡌⣿⣿⣿⢸⣿⣿⣘⣛⣓⣼⣿⡿⣸⣿⣿⣿⣿')
        message.channel.send('⣿⠿⠿⠿⠿⠿⠿⠿⠎⣿⣿⣷⡜⣿⣿⡇⣿⣿⡇⣿⣿⣿⡿⣸⣿⣿⣬⣭⣼⣿⣿⡸⣿⣿⢸⣿⣿⠿⣿⣿⣿⡉⠾⠿⠿⠿⠿⣿')
        message.channel.send('⣿⢸⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⢣⣿⣿⡇⣿⣿⡇⣿⣿⣿⢣⣿⣿⢛⣛⣛⣛⢻⣿⣧⢹⣿⢸⣿⣿⢰⣌⡻⣿⣿⣿⣿⣿⣿⡇⣿')
        message.channel.send('⣿⡶⣶⣶⡶⣶⡶⣶⣶⣶⣶⡾⠿⠿⠿⢷⣶⢖⣒⣛⣛⡛⣶⣶⣶⣾⡿⠿⠿⠿⠿⠿⠶⠿⣶⣶⣶⣾⣿⠿⠶⣶⣶⣶⣶⣶⡶⣿')
        message.channel.send('⣿⣷⡸⣿⣷⢹⢱⣿⣿⣿⡜⢣⣿⣿⢃⣿⡏⣼⣿⡿⣿⣿⡸⣿⣿⣿⡇⣿⣿⡿⠿⠿⢿⣿⣮⢹⣿⣿⢣⣾⣿⣿⣿⣿⣿⣿⡇⣿')
        message.channel.send('⣿⣿⣧⢻⣿⣇⣿⣿⢿⣿⣷⣾⣿⡏⣼⡿⣰⣿⡿⣠⢻⣿⣧⢻⣿⣿⡇⣿⣿⣇⣛⣛⣢⣿⣿⢣⣿⣿⣜⢿⣿⣿⡔⢶⣶⣶⣶⣿')
        message.channel.send('⣿⣿⣿⡎⣿⣿⣿⡟⣄⢿⣿⣿⡿⣸⣿⢣⣿⣿⣧⣭⣬⣿⣿⡎⣿⣿⡇⣿⣿⡟⢿⣿⣿⣯⣑⣛⣛⣛⣛⣃⣹⣿⣿⣎⢿⣿⣿⣿')
        message.channel.send('⣿⣿⣿⣿⠸⣿⡿⢰⣿⡜⣿⣿⢡⣿⡏⣾⣿⢟⣛⣛⣛⡛⣿⣿⡼⣿⡇⣿⣿⡇⣦⣙⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⢇⣿⣿⣿⣿')
        message.channel.send('⣿⣿⣿⣿⣷⣶⣶⣿⣿⣷⣶⣶⣾⣿⣶⣶⣶⣾⣿⣿⣿⣷⣶⣶⣶⣿⣷⣶⣶⣶⣿⣿⣷⣶⣶⣶⣶⣶⣶⣶⣶⣶⣶⣿⣿⣿⣿⣿')
        message.channel.send('Finished printing!').then(client.user.setActivity("Printing an Image: No U")).then(setTimeout(function(){client.user.setActivity("Finished printing")}, 14000)).then(setTimeout(function(){client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4")}, 17000))
  
      } else {
        message.channel.send('Unable to print. No ink available.').then(client.user.setActivity("Unable to print: No ink available")).then(setTimeout(function(){client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.4")}, 3000))
      }

     // the user can type the command ... your command code goes here :)
    
    // Adds the user to the set so that they can't talk for a minute
    talkedRecently.add(message.author.id);
    setTimeout(() => {
    // Removes the user from the set after a minute
    talkedRecently.delete(message.author.id);
    }, 20000);
    }
  }
}




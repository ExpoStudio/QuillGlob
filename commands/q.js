const talkedRecently = new Set()
module.exports = {
  name: 'q',
  description: "door",
  execute(message, args){

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`You just dropped the pie. OML iT just enploged on Quinnard face! Noe he needen go to de E ArE. (60)`);
    } else {
      const Discord = require('discord.js')
      if (message.member.roles.cache.some(role => role.name === 'smashers') & (message.content === '-q')){
        message.channel.send('Um.. I dont think sooooo')
        
      } else {
          const embed = new Discord.MessageEmbed()
            .setColor('#00FFFF')
            .setTitle('Ayy yo,')
            .setDescription('Quinnard a real one')
            .setImage('https://i.redd.it/59m8qjosw5g61.jpg')
          message.reply(embed);
            }
  

     // the user can type the command ... your command code goes here :)
    
    // Adds the user to the set so that they can't talk for a minute
    talkedRecently.add(message.author.id);
    setTimeout(() => {
    // Removes the user from the set after a minute
    talkedRecently.delete(message.author.id);
    }, 60000);
    }
  }
}



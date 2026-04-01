const talkedRecently = new Set()
module.exports = {
  name: 'yikes',
  description: "door",
  execute(message, args){



    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The door machine is broken (5)`);
    } else {
      const Discord = require('discord.js')
      if (message.member.roles.cache.some(role => role.name === 'lol') & (message.content === '-e>yikes')){
        message.channel.send('listen here. I know you may be at a time of disgust, but you need to chill out for a few. (20)')
        
      } else {
          const embed = new Discord.MessageEmbed()
            .setColor('#FFFFFF')
            .setTitle('Aha.. yeah.')
            .setDescription('Right yeah yeah.')
            .setThumbnail("https://cdn.discordapp.com/avatars/"+message.author.id+"/"+message.author.avatar+".jpeg")
            .setImage('https://i.pinimg.com/originals/5b/63/4f/5b634fd9b2d8ebcd0933759c5b170edf.gif')
            .setFooter('Ew what the heck? Get the modder forking heck away from me dawg.');
          message.reply(embed);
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



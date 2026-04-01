const talkedRecently = new Set()
module.exports = {
  name: 'cmdtaunt',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The Command Assitance is currently on cool down for you. Try again soon (20)`);
    } else {
      const embed = new Discord.MessageEmbed()
        .setColor('#00FF00')
        .setTitle('(-taunt) Command assistance')
        .setDescription('Displays some haha funny taunt embeds. These were added souley for haha funnies and trolls.')
        .addFields(
          { name: 'Notice', value: ' "-" is the prefix. With this in mind, make sure you type that before using any command.' },
          { name: 'taunt>planet', value: 'Who put you on the planet?' },
          { name: 'taunt>circus <@member>', value: 'You arent a clown, You are the entire circus. Ping someone to directly target them' },
          { name: 'taunt>trolling>ban', value: 'shows a video of someone getting banned. This was made in direct refrence to someone for funnies.' },
          { name: 'taunt>object <statement>', value: "Did someone say something thats just literally wrong? Well using this command will object it. Type a statement afterwards to directly target it." },
          { name: 'taunt>inspect>parse', value: 'Taken as offensive or not, this bot conducts, such that pertains to one in an argument of conversation. The result of this investigation was indeed _directly_  targeted toward someone' },
        )
        .setFooter('Assistance Handler. Note');
      message.reply(embed);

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

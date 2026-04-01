const talkedRecently = new Set()
module.exports = {
  name: 'cmdv',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The Command Assitance is currently on cool down for you. Try again soon (20)`);
    } else {
      const embed = new Discord.MessageEmbed()
        .setColor('#00FF00')
        .setTitle('(-v) Command assistance')
        .setDescription('The "v" in (-v) is short for "voice". You need to be in a voice channel. These were added souley for testing and trolls.')
        .addFields(
          { name: 'Notice', value: ' "-" is the prefix. With this in mind, make sure you type that before using any command.' },
          { name: 'v>sussied', value: 'plays an extremely loud amogus sound. Mainly added for trolls ngl' },
          { name: 'v>cap', value: 'Plays Stop the Cap audio' },
          { name: 'v>amogdrip', value: 'Honestly?? Dont even play this. Its really loud. Mainly added for trolls' },
          { name: 'v>fortnite', value: 'No more fortnite' },
          { name: 'v>dip', value: 'No more fortnite' },
          { name: 'v>lol', value: 'Plays a laughing clip' },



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

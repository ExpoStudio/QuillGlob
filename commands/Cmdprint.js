const talkedRecently = new Set()
module.exports = {
  name: 'cmdprint',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The Command Assitance is currently on cool down for you. Try again soon (20)`);
    } else {
      const embed = new Discord.MessageEmbed()
        .setColor('#00FF00')
        .setTitle('(-print) Command assistance')
        .setDescription('The print command is a command that sends a series of messages - spam - to form an ACSII image (an image thats made out of text). Typing any message during the spamming of messages will ruin the image')
        .addFields(
          { name: 'Notice', value: ' "-" is the prefix. With this in mind, make sure you type that before using any command.' },
          { name: 'print>imposter_is_sus', value: 'Prints that one guy whos smiling thats no associated with amogus' },
          { name: 'print>uno_reverse', value: 'prints an uno reverse card' },
          { name: 'print>no_u', value: 'prints a giant NO U' },
          { name: 'print>star_wars', value: 'prints a giant STAR WARS logo' },
          { name: 'print>eject <@member>', value: "Think someone is being sus? This command will eject whom ever you accuse. However, under a certain set of circumstances, it can and will backfire on yourself. If you have trust built up with your crewmates (by bartering), you wont be the imposter. If you eject someone who is safe, it will backfire on yourself." },
          { name: 'print>sus', value: 'yet another among us one...' },
          { name: 'print>e', value: 'Prints a giant E. No good reason in particular' },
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

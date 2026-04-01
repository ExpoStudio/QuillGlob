const talkedRecently = new Set()
module.exports = {
  name: 'cmde',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The Command Assitance is currently on cool down for you. Try again soon (20)`);
    } else {
      const embed = new Discord.MessageEmbed()
        .setColor('#00FF00')
        .setTitle('(-e) Command assistance')
        .setDescription('The "e" in (-e) is short for "emote"')
        .addFields(
          { name: 'Notice', value: ' "-" is the prefix. With this in mind, make sure you type that before using any command.' },
          { name: 'e>dip', value: 'sends a gif of a man running' },
          { name: 'e>default', value: 'Default dance (from fortnite)' },
          { name: 'e>yikes', value: 'Sends an embed full of disgust' },
          { name: 'e>gooddip', value: 'Man fade out' },
          { name: 'e>hmm', value: 'HMMM, yes, the sense here is not made out of common' },
          { name: 'e>cap', value: 'Sends a video of "Stop the cap"' },
          { name: 'e>fire', value: 'Thats pretty cool fam' },
          { name: 'e>mine', value: 'displays your personalized emote. If you do not have one, you are given a default one.' },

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

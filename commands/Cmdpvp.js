const talkedRecently = new Set()
module.exports = {
  name: 'cmdpvp',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The Command Assitance is currently on cool down for you. Try again soon (20)`);
    } else {
      const embed = new Discord.MessageEmbed()
        .setColor('#00FF00')
        .setTitle('(-pvp) Command assistance')
        .setDescription('Battle it out with someone in a furious 1v1.')
        .addFields(
          { name: 'Notice', value: ' "-" is the prefix. With this in mind, make sure you type that before using any command. ? indicates an optional argument.' },
          { name: '-pvp <@member> <toolname?>', value: 'Command Syntax' },
          { name: '   .', value: 'Only one battle can happen at a time' },
          { name: '   .', value: 'If you fold up your opponent, all of their items will drop, allowing you to pick them up, and they will become a ghost.' },
          { name: '   .', value: 'Likewise, if you get rolled up by your opponent, you will lose all of your items acquired and will become a ghost' },
          { name: '   .', value: 'A ghost cannot use this command and will need to barter in order to become alive again' },
          { name: '   .', value: 'If the tool name is "fire", this will use up your fire charge. This will result in a guaranteed victory, though all items that the opponent drops will be burned' },
          { name: '   .', value: 'You cannot win if you use fire against someone with fire resistance' },
          //  . .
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

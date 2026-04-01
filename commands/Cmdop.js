const talkedRecently = new Set()
module.exports = {
  name: 'cmdop',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The Command Assitance is currently on cool down for you. Try again soon (20)`);
    } else {
      const embed = new Discord.MessageEmbed()
        .setColor('#FFFF00')
        .setTitle('Operator command assistance')
        .setDescription('If you are an operator and are having troubles with commands, dont worry, I gotchu.')
        .addFields(
          { name: 'Notice', value: ' "-" is the prefix. With this in mind, make sure you type that before using any command.' },
          { name: 'give <@member> <valid:item>', value: 'Give an item to someone. The current list of valid items goes as follows: nametag, fire_charge, fire_res / fire_resistance, ink_sac, trust, bone, gold, and bed.' },
          { name: 'clear <@member> <valid:item>', value: 'Removes an item from a user. The valid item names are listed above.' },
          { name: 'op <@member>', value: 'Gives a user access to operator commands. Only the developer can execute this command' },
          { name: 'deop <@member>', value: 'Removes access to operator commands. Only the developer can use this command' },
          { name: 'ban <@member> <reason?>', value: "This bans the specified user from using squillglob. This should only be used in serious situations. If it is used for ***HAHA FUNNIES***, then it is somewhat acceptable if the developer says so" },
          { name: 'pardon <@member> <reason?>', value: 'This unbans the specified user from using squillglob.' },



        )
        .setFooter('You must be opped to use these commands. Any abuse in admin commands will result in a deop.');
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

const talkedRecently = new Set()
module.exports = {
  name: 'cmdinfo',
  description: 'gota learn sau firts',
  execute(message, args, client) {
    const Discord = require('discord.js');
    let messageArgs = args.join(" ")
    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`You must wait within a (35) second window between sending this command`);

    } else {
      const embed = new Discord.MessageEmbed()
        .setColor('#FFFF00')
        .setTitle('(-info) command assistance')
        .setDescription('The info command category sends information on other commands.')
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .addFields(
          { name: 'Linked commands', value: `Below here is a series of commands which are linked to this category`, inline: true },
          { name: "info>help", value: `Reveals the first page of the command assistance center, which gives detail on individual comamnds`, inline: true },
          { name: 'info>help2', value: 'Reveals the first page of a command assistance center, which gives details on individual commands', inline: true },
          { name: 'info>commands', value: 'Reveals information on specific command categories', inline: true },
          { name: 'info>info', value: 'Information is revealed about the info command', inline: true },
          { name: 'info>door', value: 'reveals information detailing the door command', inline: true },
          { name: 'info>answer', value: 'Gives information on the answer command', inline: true },
          { name: 'info>taunt', value: 'Gives info and linked commands to the taunt category', inline: true },
          { name: 'info>call', value: 'Gives info and linked commands to the call command', inline: true },

        )
        .setTimestamp()
      message.reply(embed)

    }




    // messageArgs






    // Let's pretend you mentioned the user you want to add a role to (!addrole @euser Role Name):




    // the user can type the command ... your command code goes here :)

    // Adds the user to the set so that they can't talk for a minute
    talkedRecently.add(message.author.id);
    setTimeout(() => {
      // Removes the user from the set after a minute
      talkedRecently.delete(message.author.id);
    }, 35000);
  }
}

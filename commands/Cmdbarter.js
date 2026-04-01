const talkedRecently = new Set()
module.exports = {
  name: 'cmdbarter',
  description: 'The description and linked commands in association wi',
  execute(message, args, client) {
    const Discord = require('discord.js');
    let messageArgs = args.join(" ")
    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`You must wait within a (35) second window between sending this command`);

    } else {
      const embed = new Discord.MessageEmbed()
        .setColor('#FFFF00')
        .setTitle('(-barter) command assistance')
        .setDescription('Try your luck bartering with piglins using the (-barter) command! Some items are special, while others are just for memes or dont have a use. Out comes are randomized (weighed)')
        .addFields(
          { name: "Additional info", value: "The cooldown is 8 seconds, considering you will need to smelt your gold. If you die while bartering, all items, gold, and active abilities will be lost" },
          { name: "Loot Table", value: "Heres the loot you can receive from bartering: Name tags, Obsidian, String, FireRes, Nothing, Ender Pearls, Bones, Beds, Fire Charges and Ink Sacs" },
          { name: "Linked commands", value: "Below will be a list of linked commands to the barter command" },
          { name: "-blastfurnace", value: "An ability that reduces the cooldown of bartering for a short period of time. If you die, you will lose this ability" },

          { name: "-barter <mine>", value: "The first argument to this command. If you die in the midst of bartering, use this command to mine for gold. Beware though, you can die while mining!" }


        )

        .setTimestamp()
      message.reply(embed)

    }



    // the user can type the command ... your command code goes here :)

    // Adds the user to the set so that they can't talk for a minute
    talkedRecently.add(message.author.id);
    setTimeout(() => {
      // Removes the user from the set after a minute
      talkedRecently.delete(message.author.id);
    }, 35000);
  }
}

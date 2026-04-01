const talkedRecently = new Set()
module.exports = {
  name: 'PN',
  description: "door",
  execute(message, args){
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Squillglob Update Center Is on cooldown (20)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'smashers') & (message.content === '-info>help2')){
        message.channel.send('im sure you are updated already... haha')
        
      } else {
          const embed = new Discord.MessageEmbed()
            .setColor('#00FF00')
            .setTitle('Squillglob Update Center ; Whats Poppin?')
            .setDescription('Welcome to the squillglob patch notes. After an update to sqillglob, patch notes will be updated here.')
            .addFields(
                 { name: 'Reminder', value: ' "-" is the prefix. With this in mind, make sure you type that before using any command. Commands do not include any "generic responses" that bot will respond to. Depending on what you have done, certain categories of comands will be unavailable to you. So watch out...' },
                 { name: '+new category', value: 'new command category for the help and patch notes command (info>)', inline: true },
                 { name: 'changed category', value: 'changed parse_inspection as a category as a taunt (taunt>inspect>)', inline: true },
                 { name: '+added commands', value: 'added a new category and commands [v>](>sussied, >hurracane, >3am, >cap, >stopsound, >skip)', inline: true },
                 { name: '+added function', value: 'Added the Cooldown command function. this was added to prevent spamming.', inline: true },
                 { name: '+new emotes', value: 'added new emotes (>gooddip, >hmm, >cap, >default, >duo_staff)', inline: true },
                 { name: '+commands', value: 'Added 6 new door command', inline: true },
                 { name: '+added syntax', value: 'Changed ', inline: true },
                 { name: '+added command', value: 'Added a second page to the Squillglob Command Assistance Guide', inline: true },
                 { name: 'bug fix', value: 'Fix a bug that would constantly spam the chat whenever the command was used', inline: true },
                 { name: 'bug fix', value: 'The SHOULD no longer be triggered twice', inline: true },
                 { name: '+added commands', value: 'added new things to print for the print commands', inline: true },
                 { name: '+added commands', value: 'added new eject sector of the print command. Use this to eject people from the ship if you find them SUSSY', inline: true },
                 { name: '+added commands', value: 'added new update command. This is to update squillglob to support all of dem latest featoresies', inline: true },
                 { name: '+added commands', value: 'Added new section to taunt command. ("taunt>object")', inline: true },
                 { name: '+added commands', value: 'Added new section to inspect command. ("inspect>4k>")', inline: true },
                 { name: 'Inspect 4k Description', value: 'This section is used to inspect case files, however, only a small amount of people can access it.', inline: true }

            )
            .setFooter('Update Center. ver 5.5');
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
}

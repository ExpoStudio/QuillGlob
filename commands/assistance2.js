const talkedRecently = new Set()
module.exports = {
  name: 'assistance2',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The Command Assitance is currently on cool down for you. Try again soon (20)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'smashers') & (message.content === '-info>help2')) {
        message.channel.send('im sure you are **fine**.... again ....')

      } else {
        const embed = new Discord.MessageEmbed()
          .setColor('#00FF00')
          .setTitle('SquillGlob Command Assistance Page 2 ; Welcome back!')
          .setDescription('Here is a list of fields that contains all the commands, and what they do. Use (-info>help1) to go back to the first page, (-info>help2) to go to the next). Additionally, If you would like more detail on a certain command field, use (-info>commands)')
          .addFields(
            { name: 'Reminder', value: ' "-" is the prefix. With this in mind, make sure you type that before using any command. Commands do not include any "generic responses" that bot will respond to. Depending on what you have done, certain categories of comands will be unavailable to you. So watch out...' },
            { name: 'Generic Responses', value: 'Info on this is on page 1' },
            { name: 'v>sussied', value: 'An Extremely loud, voice channel sound effect, mainly for trolling' },
            { name: 'info>help2', value: 'access to the second page of the Command Assistance Guide' },
            { name: 'taunt>inspect>dookie', value: 'analyses the dookie value of one inner self. The results may vary even for the same user, but may also remain consistant beyond multiple users. (Very rare)' },
            { name: 'e>cap', value: 'stop the cap... Stop the cap right now stop the cap' },
            { name: 'v>cap', value: 'Voice channel Command. Stop the cap' },
            { name: 'e>fire', value: 'Expression of something that is just burning.' },
            { name: 'print>eject <@member>', value: 'if you are just quite sus of someone, you can vote to eject them with this command' },
            { name: 'e>mine', value: 'This is your custom assigned emote. This cannot be changed unless directly accepted. Your custom emote must be a gif. Those who are not assigned a personal emote will recieve a default one.' },
            { name: 'info>countdown', value: 'Currently disabled' },
            { name: 'info>update', value: 'Searches and updates squillglob to the latest version' },
            { name: 'taunt>object <@member>', value: 'Use this to object any form of criticism or something. Ping a member to directly target them' },
            { name: 'duo>translate>espanol', value: 'call duolingo to translate someting in spanish' },
          )
          .setFooter('Assistance Handler. Spamming of the commands has been reduced. Note that any atempt to break the bot will result in the disability to use commands');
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



const talkedRecently = new Set()
module.exports = {
  name: 'commands',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The Command Assitance is currently on cool down for you. Try again soon (20)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'smashers') & (message.content === '-info>help')) {
        message.channel.send('im sure you are **fine**.....')

      } else {
        const embed = new Discord.MessageEmbed()
          .setColor('#00FF00')
          .setTitle('SquillGlob Command Category Assistance ; Welcome!')
          .setDescription('This will display a list of commands, which will send additional details and linked / related commands')
          .addFields(
            { name: 'Notice', value: ' "-" is the prefix. With this in mind, make sure you type that before using any command. Commands do not include any "generic responses" that bot will respond to. Many commands will not work depending on some dependencies.' },
            { name: '-info>info', value: 'Gives detail on the info command' },
            { name: '-call>info', value: 'Gives detail on the call command' },
            { name: '-barter>info', value: 'Gives detail on bartering' },
            { name: '-print>info', value: 'Gives info on the print command' },
            { name: '-e>info', value: 'Gives info on the Emote command' },
            { name: '-v>info', value: 'Gives info on the Voice command' },
            { name: '-taunt>info', value: 'Gives info on the taunt command' },
            { name: '-pvp>info', value: 'Gives info on the pvp command' },
            { name: '-op>info', value: 'Gives info on the operator commands' }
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
}



const talkedRecently = new Set()
module.exports = {
  name: 'assistance',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`The Command Assitance is currently on cool down for you. Try again soon (20)`);

    } else {
      const embed = new Discord.MessageEmbed()
        .setColor('#00FF00')
        .setTitle('SquillGlob Command Assistance ; Welcome!')
        .setDescription('Here is a list of fields that contains all the commands, and what they do. Use (-info>help2) to reveal the second page. If you would like more detail on a certain command field, use (-info>commands). If you are an operator and need op commands, (-info>op)')
        .addFields(
          { name: 'Notice', value: ' "-" is the prefix. With this in mind, make sure you type that before using any command. Commands do not include any "generic responses" that bot will respond to. Many commands will not work depending on some dependencies.' },
          { name: 'Generic Responses', value: 'The bot will respond to any of the following exact messages: "I didnt ask", "you are wrong", "shut up", "rollie", "can i have something to eat", "agree" and he will not respond to you if you say "shut up". Note that most of these will be changed to embeds later on' },
          { name: 'door', value: 'Summons a door.' },
          { name: '2 - 7door', value: 'Summons doors.' },
          { name: 'e>dip', value: 'Run away from your troubles' },
          { name: 'e>default', value: 'Default dance dauwg' },
          { name: 'e>duo_staff', value: 'Buff duolingo do staff tworl' },
          { name: 'e>justified', value: 'Dance justifiably' },
          { name: 'e>yikes', value: 'Uh... yikes' },
          { name: 'e>gooddip', value: 'im out...' },
          { name: 'e>hmm', value: 'HMMMMMM' },
          { name: 'barter', value: 'Take your chances and barter with piglins. Depending on your luck, access to other commands may be granted/revoked based on some items given.' },
          { name: 'barter mine', value: 'if youve taken your chances with piglins and lost, take your chances mining for more gold' },
          { name: 'print>sus', value: 'Prints an image thats sus.' },
          { name: 'print>star_wars', value: 'Prints an image.. along time ago, froma  galazy far far away...' },
          { name: 'print>when_the_imposter_is_sus', value: 'Prints an image... that is self explanatory' },
          { name: 'print>uno_reverse', value: 'Prints an image... that is also self explanatory' },
          { name: 'print>no_u', value: 'Prints an image; NO U' },
          { name: 'call>quinnard', value: 'Calls someone... thats a real one' },
          { name: 'taunt>trolling>ban', value: 'We just do a little trolling daugue' },
          { name: 'taunt>planet', value: 'Taunts; did i put you on the planet?' },
          { name: 'mcfact', value: 'Tells a minecraft fact.' },
          { name: 'agree', value: 'Will SquillGlob agree? Who knows. ' },
          { name: 'fact', value: 'Will be changed out every once in a while' },
          { name: 'taunt>circus', value: 'You arent a clown bro' },
          { name: 'taunt>inspect>parse', value: 'Taken as offensive or not, this bot conducts a parse investigation, such that pertains to one in an argument of conversation. It is scientifically proven that this is not very reliable, and somewhere around 33.333% of these tests that when run will have the same outcome' },
          { name: 'insult', value: 'Displays a message that, by all means, should be of implication that the message is directed toward the person you are saying it to.' }
        )
        .setFooter('Assistance Handler. Note that spamming bot commands will result in the prohibition of using the bot');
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




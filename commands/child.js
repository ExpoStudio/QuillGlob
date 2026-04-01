const talkedRecently = new Set()
module.exports = {
  name: 'child',
  description: "door",
  execute(message, args) {
    const Discord = require('discord.js')


    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Nope. You have already tried ( and most likely failed ) to access this case file within the past 5 minutes. You must wait 5 minutes in order to access this information again.`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'lol') & (message.content === '-inspect>4k>slpv_case_file')) {
        message.channel.send('You really thought..... chances are, you telling me to fetch the case file for this, you prolly already got clapped in 4k before. Get out')

      } else if (message.member.roles.cache.some(role => role.name === 'Luigi') || (message.member.roles.cache.some(role => role.name === 'Agent ShrimP'))) {

        const embed = new Discord.MessageEmbed()
          .setColor('#800080')
          .setTitle("The SLPV incident Case File")
          .setDescription('here is a screenshot taken in real time of the evidence at play...')
          .setThumbnail('https://cdn.discordapp.com/avatars/408381313134100480/3a23dcdc32c535e6de7896319df4c041.png')
          .addFields(
            { name: "Case File Status", value: "Closed and Clapped", inline: true },
            { name: "Secured Document", value: "https://images.emojiterra.com/twitter/v13.0/512px/1f4ce.png", inline: true }
          )
          .setImage('https://cdn.discordapp.com/attachments/846839002275119115/867171257618006056/Screenshot_20210720-182149.jpg')
          .setFooter('I guess he didnt get to have his cupcake. So sad. Too bad.')

        const embed2 = new Discord.MessageEmbed()
          .setColor('#800000')
          .setTitle('Evidence file')
          .setDescription('here is another screenshot of the evidence')
          .setThumbnail('https://images.emojiterra.com/twitter/v13.0/512px/1f4ce.png')
          .setImage('https://media.discordapp.net/attachments/761917275062009887/867182595192520714/Screenshot_20210720-191349-445.png')
          .setFooter('All evidence being held in the court of law is owned and liscenced by SquiddyBoy Studios and ESI Productions')

        const embed3 = new Discord.MessageEmbed()
          .setColor('#800000')
          .setTitle('Evidence file: Witness Evidence SnapShot')
          .setDescription('Here is a direct quote from the alleged witness of the case seen to be vouching toward the opposition of this man')
          .setThumbnail('https://cdn.discordapp.com/avatars/481934383742320641/631c61d805581a07cd2af5fd0447dd95.png')
          .setImage('https://cdn.discordapp.com/attachments/846839002275119115/867184782563737610/image_evidence.jpg')
          .setFooter('All evidence being held in the court of law is owned and liscenced by SquiddyBoy Studios and ESI Productions')


        message.channel.send('Well... theres only one person here').then(setTimeout(function() { message.channel.send('In which i know within complete certainty...') }, 4000)).then(setTimeout(function() { message.channel.send('That this he likes children') }, 6000)).then(setTimeout(function() { message.channel.send('common knowledge... but this time? Man been caught in 4K digital dolby atmos') }, 10000)).then(setTimeout(function() { message.channel.send('We acctaully have a case of classified information for you to review! ( Only certain peoples can view it )') }, 14000)).then(setTimeout(function() { message.channel.send("Give me a moment and i will fetch the ***Case File Folder***") }, 19000)).then(setTimeout(function() { message.reply(embed) }, 27000)).then(setTimeout(function() { message.reply(embed2) }, 32000)).then(setTimeout(function() { message.reply(embed3) }, 39000)).then(setTimeout(function() { message.channel.send('Thank you for your time. and as for you <@!408381313134100480>, you just got utmost clapped no cap fr') }, 43000))


      } else {
        message.channel.send('you do not have the rights to reveal this 4k case file')
      }


      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 300000);
    }
  }
}

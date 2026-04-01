const talkedRecently = new Set()
module.exports = {
  name: 'dookie',
  description: "door",
  execute(message, args) {


    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Calling cap has made you tired. (10)`);
    } else {
      if (message.member.roles.cache.some(role => role.name === 'smashers') & (message.content === 'taunt>inspect>dookie')) {
        message.channel.send('```Conducting an investigation```')
        message.channel.send('```Loading.......```')
        message.channel.send('```parsing data.....```')
        message.channel.send('```results passed```')
        message.channel.send('_hmmmm_')
        message.channel.send('***Result*** : After the results have been passed, it appears that we have come to the formal conclusion that you are none other than  a doodie can. AHHAHALOLOL GET DOOKIED ON LOL AHAHAHAHAHA.')

      } else {
        message.channel.send('```Conducting an investigation')
        message.channel.send('```Loading.......```')
        message.channel.send('```parsing data.....```')
        message.channel.send('```results passed```')
        message.channel.send('_hmmm_')
        message.channel.send('***Result*** : After the results have passed, it appears that we have formally come to the conclusion that you, as of this moment, are not a dookie can. Congrats!')


      }

      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 10000);
    }
  }
}



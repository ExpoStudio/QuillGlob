const talkedRecently = new Set()
module.exports = {
  name: 'say',
  description: "door",
  execute(message, args, client){

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`You will loose your voice if you keep talking too much. wait.`);
    } else {
        const messageArgs = args.join(" ")
        const say = require('say')
        client.on('message', async message => {
          if (message.content === '-say') {
            const connection = await message.member.voice.channel.join();
    
        const dispatcher = connection.play(say.speak(`${messageArgs}`));
        message.channel.send('```Stop the cap```')
        dispatcher.on('whateer', () => {
          console.log('blow');
        });
      }});

     // the user can type the command ... your command code goes here :)
    
    // Adds the user to the set so that they can't talk for a minute
    talkedRecently.add(message.author.id);
    setTimeout(() => {
    // Removes the user from the set after a minute
    talkedRecently.delete(message.author.id);
    }, 60000);
    }
  }
}

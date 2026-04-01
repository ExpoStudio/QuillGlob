const talkedRecently = new Set()
 module.exports = {
    name: 'test',
    description: "this is a ping command!",
    execute(message, args){

        if (talkedRecently.has(message.author.id)) {
            message.channel.send(`You cannot spam this command. Calm down (5)`);
          } else {
            message.channel.send('This message is sent to indecate the bot is up, running, and that the commands are functional. If you are using this message, more than likely a command has stopped functioning.').then((sentMessage) => sentMessage.edit("this is a test to make sure bot edititng works")).then((sentMessage) => sentMessage.edit("......")).then((sentMessage) => sentMessage.edit("........")).then((sentMessage) => sentMessage.edit(".............."))
            
      
           // the user can type the command ... your command code goes here :)
          
          // Adds the user to the set so that they can't talk for a minute
          talkedRecently.add(message.author.id);
          setTimeout(() => {
          // Removes the user from the set after a minute
          talkedRecently.delete(message.author.id);
          }, 5000);
          }
        }
      }
      
      

const talkedRecently = new Set()
 module.exports = {
    name: 'test',
    description: "this is a ping command!",
    execute(message, args){

        if (talkedRecently.has(message.author.id)) {
            message.channel.send(`TEst`);
          } else {
            message.channel.send('this messgage should work');

      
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
      
      

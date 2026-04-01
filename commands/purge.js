/*const talkedRecently = new Set()
 module.exports = {
    name: 'purge',
    description: "this is a ping command!",
    execute(message, args){

        if (talkedRecently.has(message.author.id)) {
            message.channel.send(`You cannot spam this command. Calm down (5)`);
          } else {
            if (message.member.roles.cache.some(r => r.name === "Luigi")){
            const args = message.content.split(' ').slice(1);
            const amount = args.join(' ');

            if(!amount) return message.reply('You have to give an amon');
            if(amount > 100) return message.reply("you cannot delete more than this many messages")
            
            await message.channel.messages.fetch({ limit: amount }).then(messages => {
              message.channel.bulkDelete(messages)
            })
          } else {
            message.channel.send("You are not allowed to use this command").then(message.delete())
          }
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
    
 */
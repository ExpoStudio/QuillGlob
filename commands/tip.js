const talkedRecently = new Set()
module.exports = {
    name: 'tip',
    description: "this is a ping command!",
    execute(message, args){

        if (talkedRecently.has(message.author.id)) {
            message.channel.send(`You have already inspected someone or yourself. You need to wait. (20)`);

          } else if (message.member.roles.cache.some(role => role.name === 'smashers')){
            let pong = message.author.id
            let ping = `Dude you can't Inspect. To them, you are just a waste of their time.`
            message.channel.send(`<@${pong}>`, ping)


          } else {
            let pingmember = message.mentions.members.first()
            let self = message.author.id
            if (pingmember.roles.cache.some(role => role.name === 'QuillGlob')){
              message.channel.send('```Conducting a sleuth```')
              message.channel.send('```Loading.......```')
              message.channel.send('```parsing data.....```')
              message.channel.send('```results passed```')
              message.channel.send('hmmmm')
              message.channel.send(`***Result*** : <@${self}> You really thought i would perform an investigation on MYSELF?? You are severly stupid. Its insane.`)
        



            
          } else {
            if (message.content === '-taunt>inspect>parse'){
              let self = message.author.id
              message.channel.send('```Conducting a sleuth```')
                 message.channel.send('```Loading.......```')
                 message.channel.send('```parsing data.....```')
                 message.channel.send('```results passed```')
                 message.channel.send('hmmmm')
                 message.channel.send(`***Result*** : ${self} You ***seem*** like the type of person that whenever disproved of something in an argument parsing up something you would supposedly do, ***purposefully do it*** in a desperate attempt to be ***"funny"***.`)
           
                

            } else {
                let pingmember = message.mentions.members.first()
                      message.channel.send('```Conducting a sleuth```')
                      message.channel.send('```Loading.......```')
                      message.channel.send('```parsing data.....```')
                      message.channel.send('```results passed```')
                      message.channel.send('hmmmm')
                      message.channel.send(`***Result*** : ${pingmember} You ***seem*** like the type of person that whenever disproved of something in an argument parsing up something you would supposedly do, ***purposefully do it*** in a desperate attempt to be ***"funny"***.`)
                    }
                  
                
      
            // Let's pretend you mentioned the user you want to add a role to (!addrole @user Role Name):

    
        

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
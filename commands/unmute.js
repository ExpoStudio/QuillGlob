const Discord = require("discord.js")

const talkedRecently = new Set()
 module.exports = {
    name: 'cunmute',
    description: "this is a ping command!",
    execute(message, args){
        let mutemember = message.mentions.members.first()
        let muteargs = args[2]
        let reason = args.slice(2).join(' ')
      

       

        if (talkedRecently.has(message.author.id)) {
            message.channel.send(`Yo ight man dont spam this fam (10)`).then(message.delete());

          } else if (mutemember == null){
            message.channel.send(`Unidentified User`)


        } else if (!mutemember.roles.cache.some(r => r.name == "in") || !mutemember.roles.cache.some(r => r.name == "call")){
          message.channel.send("This member isnt in a call")
          } else if (message.member.roles.cache.some(r => r.name === "cown")){


            const muteR = new Discord.MessageEmbed()
            .setTitle("User has been successfully Unmuted")
            .setDescription(`The Owner of the call has unmuted ${mutemember}`)
            .addFields(
              { name: "Call Owner", value: `${message.member.user}`, inline: true},
              { name: "Affected User", value: `${mutemember}`, inline: true},
              { name: "Reason", value: `"${reason}"`, inline: true}
            )
            .setColor(`#00FF00`)
            .setThumbnail("https://cdn.discordapp.com/avatars/"+message.author.id+"/"+message.author.avatar+".jpeg")

    
            const muteU = new Discord.MessageEmbed()
            .setTitle("User has been successfully unmuted")
            .setDescription(`The Owner of the call has unmuted ${mutemember}`)
            .addFields(
              { name: "Call Owner", value: `${message.member.user}`, inline: true},
              { name: "Affected User", value: `${mutemember}`, inline: true},
            )
            .setColor(`#00FF00`)
            .setThumbnail("https://cdn.discordapp.com/avatars/"+message.author.id+"/"+message.author.avatar+".jpeg")





            if (args[2]){
                const mute = message.guild.roles.cache.find(role => role.name === "cmute")
                mutemember.roles.remove(mute)
                message.channel.send(muteR).then(message.delete())
              } else if (!muteargs || mutemember){
                const mute = message.guild.roles.cache.find(role => role.name === "cmute")
                mutemember.roles.remove(mute)
                message.channel.send(muteU).then(message.delete())
              }
            
          } else {
            message.channel.send("You are not allowed to send this command")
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
      
      
      

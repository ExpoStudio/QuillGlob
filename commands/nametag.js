const talkedRecently = new Set()
module.exports = {
  name: 'nametag',
  description: "this is a ping command!",
  execute(message, args, client) {

    const renamemember = message.mentions.members.first()
    const renamename = args.slice(1, 32).join(" ")
    const nametag = message.guild.roles.cache.find(r => r.name == "nametag")


    if (talkedRecently.has(message.author.id)) {
      return;
    }
    if (!message.member.roles.cache.some(r => r.name == "nametag")) {
      message.channel.send("You need a nametag to perform this action")
    } else if (message.member.roles.cache.some(r => r.name == "nametag")) {
      if (!renamemember) {
        message.channel.send("Ping the person you want to rename")
        return;
      } else if (!renamename) {
        message.channel.send("Oh hey! Let me request to name someone without ***providing*** a name <:what:954475719994523709>")
      } else if (renamemember && renamename) {
        try {
          if (renamename == "dinnerbone") {
            message.channel.send(`So you want to rename ${renamemember} to "${renamename}??" They'll just be upside down...`)
          } else if (renamename == "jeb_") {
            message.channel.send(`So you want to rename ${renamemember} to "${renamename}"?? They'll just be.. uh.. rainbow`)
          } else {
            message.channel.send(`So you want to rename ${renamemember.user.tag} to ${renamename}? Gotchu`)
          }
        } catch (error) { console.log("no names matched the selected ones") }
        try {
          if (renamemember == message.author.id) {
            message.channel.send("Quite like you to use a nametag, a rare find, only to try to use it on yourself. (You cant)")
            return;
          } else {
            try {
              setTimeout(function() { message.channel.send(`Renaming ${renamemember.user.tag} to "${renamename}"...`) }, 2000)
              setTimeout(function() { renamemember.setNickname(`${renamename}`).then(message.member.roles.remove(nametag)) }, 3000)
              setTimeout(function() { message.channel.send(`You have nametagged ${renamemember.user.tag} and changed their name to "${renamename}!"`) }, 3500)
            } catch (error) { message.channel.send("If the person you renaming has a higher role of order than me, then i cannot rename them") }
          }
        } catch (error) { return; }



      } else {
        message.channel.send("<:what:954475719994523709>")



        // the user can type the command ... your command code goes here :)

        // Adds the user to the set so that they can't talk for a minute
        talkedRecently.add(message.author.id);
        setTimeout(() => {
          // Removes the user from the set after a minute
          talkedRecently.delete(message.author.id);
        }, 2000);
      }
    }
  }
}



const talkedRecently = new Set()
module.exports = {
  name: 'inv',
  description: "this is a ping command!",
  execute(message, args, client) {
    const owner = "<@725868682659495977>"
    const Discord = require('discord.js')
    const self = message.member
    const pingmember = message.mentions.members.first()
    if (talkedRecently.has(message.author.id)) {
      message.channel.send("You need to wait to use this")
    } else {
      if (!pingmember) {
        if (self.roles.cache.some(r => r.name == "nametag")) {
          var hasnametag = "You have a nametag! Use this to rename someone"
          var nametag = "✅"
        } else {
          var hasnametag = "You do not have a nametag. You can get one by bartering"
          var nametag = "❌"
        }
        if (self.roles.cache.some(r => r.name == 'broke')) {
          var isbroke = "You do not have any gold.  Use (-barter mine) to mine for some"
          var gold = "❌"
        } else {
          var isbroke = "You have gold! Use the (-barter) command to barter with piglins"
          var gold = "✅"
        }
        if (self.roles.cache.some(r => r.name == 'bed')) {
          var hasbed = "You have a bed!. If you die while bartering, you wont lose your stuff. However, if you die in the midst of pvping someone, you will not become a ghost, but youll lose your bed (spawn point obstructed)"
          var bed = "✅"
        } else {
          var hasbed = "You do not have a bed. If you die while bartering, you will lose all of your things"
          var bed = "❌"
        }
        if (self.roles.cache.some(r => r.name == 'firecharge')) {
          var hasfirech = "You have a fire charge! If the tool you are using to pvp someone is 'fire', then this will use up your fire charge. This results in a guaranteed victory, but all items dropped will be burned"
          var charge = "✅"
        } else {
          var hasfirech = "You do not have fire charges. You cannot use 'fire' as your pvp tool"
          var charge = "❌"
        }
        if (self.roles.cache.some(r => r.name == 'fireres')) {
          var hasfireres = "You have a potion of fire resistance; you are immune to fire damage. If someone battles you with 'fire' as their desired tool, this will result in a guaranteed loss for them."
          var fireres = "✅"
        } else {
          var hasfireres = "You do not have fire resistance. If someone pvps you with 'fire', its a guaranteed victory for them"
          var fireres = "❌"
        }
        if (self.roles.cache.some(r => r.name == 'safe')) {
          var istrusted = "You are trusted! If someone decides to eject you, you will not be labeled an imposter, and everyone wont trust the person who ejected you"
          var trust = "✅"
        } else {
          var istrusted = "You dont have trust."
          var trust = "❌"
        } if (self.roles.cache.some(r => r.name == 'lol')) {
          var istrusted = "You are not trusted in the slightest. No one will believe you. Barter to bring back either obsidian or ender pearls to regain trust"
          var trust = "❌"
        }
        if (self.roles.cache.some(r => r.name == 'ink')) {
          var hasink = "You have ink sacs. With this, you can execute any (-print) command."
          var ink = "✅"
        } else {
          var hasink = "You do not have ink. You arent printing anything"
          var ink = "❌"
        }
        if (self.roles.cache.some(r => r.name == 'opped')) {
          var isopped = "You are opped! You are able to perform special commands"
          var op = "✅"
        } else if (`${message.member}` == owner) {
          var isopped = "You are the developer. You have top permissions"
          var op = "✅"
        } else {
          var isopped = "You are not opped"
          var op = "❌"
        }
        if (self.roles.cache.some(r => r.name == 'ghost')) {
          var isalive = "You are dead! You'll need to find bones or a bed to bring yourself to life (barter)"
          var alive = "❌"
        } else {
          var isalive = "You are alive and well!"
          var alive = "✅"
        }

        const embed = new Discord.MessageEmbed()
          .setColor('#FFFF00')
          .setTitle(`${self.user.tag}'s inventory`)
          .setDescription('This is a list of all the items you have acquired')
          .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
          .addFields(
            { name: `Name Tag ${nametag}`, value: `${hasnametag}`, inline: true },
            { name: `Gold ${gold}`, value: `${isbroke}`, inline: true },
            { name: `Bed ${bed}`, value: `${hasbed}`, inline: true },
            { name: `Fire Charge ${charge}`, value: `${hasfirech}`, inline: true },
            { name: `Fire Resistance ${fireres}`, value: `${hasfireres}`, inline: true },
            { name: `Ink Sac ${ink}`, value: `${hasink}`, inline: true },
            { name: `Trust Status ${trust}`, value: `${istrusted}`, inline: true },
            { name: `Alive Status ${alive}`, value: `${isalive}`, inline: true },
            { name: `Operator Status ${op}`, value: `${isopped}`, inline: true },

          )
          .setTimestamp()
        message.channel.send(embed)
      } else if (pingmember == undefined) {
        message.channel.send("This is not a valid player")

      } else if (pingmember) {
        if (pingmember.roles.cache.some(r => r.name == "nametag")) {
          var hasnametag = "You have a nametag! Use this to rename someone"
          var nametag = "✅"
        } else {
          var hasnametag = "You do not have a nametag. You can get one by bartering"
          var nametag = "❌"
        }
        if (pingmember.roles.cache.some(r => r.name == 'broke')) {
          var isbroke = "You do not have any gold.  Use (-barter mine) to mine for some"
          var gold = "❌"
        } else {
          var isbroke = "You have gold! Use the (-barter) command to barter with piglins"
          var gold = "✅"
        }
        if (pingmember.roles.cache.some(r => r.name == 'bed')) {
          var hasbed = "You have a bed!. If you die while bartering, you wont lose your stuff. However, if you die in the midst of pvping someone, you will not become a ghost, but youll lose your bed (spawn point obstructed)"
          var bed = "✅"
        } else {
          var hasbed = "You do not have a bed. If you die while bartering, you will lose all of your things"
          var bed = "❌"
        }
        if (pingmember.roles.cache.some(r => r.name == 'firecharge')) {
          var hasfirech = "You have a fire charge! If the tool you are using to pvp someone is 'fire', then this will use up your fire charge. This results in a guaranteed victory, but all items dropped will be burned"
          var charge = "✅"
        } else {
          var hasfirech = "You do not have fire charges. You cannot use 'fire' as your pvp tool"
          var charge = "❌"
        }
        if (pingmember.roles.cache.some(r => r.name == 'fireres')) {
          var hasfireres = "You have a potion of fire resistance; you are immune to fire damage. If someone battles you with 'fire' as their desired tool, this will result in a guaranteed loss for them."
          var fireres = "✅"
        } else {
          var hasfireres = "You do not have fire resistance. If someone pvps you with 'fire', its a guaranteed victory for them"
          var fireres = "❌"
        }
        if (pingmember.roles.cache.some(r => r.name == 'safe')) {
          var istrusted = "You are trusted! If someone decides to eject you, you will not be labeled an imposter, and everyone wont trust the person who ejected you"
          var trust = "✅"
        } else {
          var istrusted = "You dont have trust."
          var trust = "❌"
        } if (pingmember.roles.cache.some(r => r.name == 'lol')) {
          var istrusted = "You are not trusted in the slightest. No one will believe you. Barter to bring back either obsidian or ender pearls to regain trust"
          var trust = "❌"
        }
        if (pingmember.roles.cache.some(r => r.name == 'ink')) {
          var hasink = "You have ink sacs. With this, you can execute any (-print) command."
          var ink = "✅"
        } else {
          var hasink = "You do not have ink. You arent printing anything"
          var ink = "❌"
        }
        if (pingmember.roles.cache.some(r => r.name == 'opped')) {
          var isopped = "You are opped! You are able to perform special commands"
          var op = "✅"
        } else {
          var isopped = "You are not opped"
          var op = "❌"
        }
        if (pingmember.roles.cache.some(r => r.name == 'ghost')) {
          var isalive = "You are dead! Youll need to find bones or a bed to bring yourself to life (barter)"
          var alive = "❌"
        } else {
          var isalive = "You are alive and well"
          var alive = "✅"
        }

        const Pembed = new Discord.MessageEmbed()
          .setColor('#FFFF00')
          .setTitle(`${pingmember.user.tag}'s inventory`)
          .setDescription(`This is what ${pingmember.user.tag}'s inventory looks like`)
          .addFields(
            { name: `Name Tag ${nametag}`, value: `${hasnametag}`, inline: true },
            { name: `Gold ${gold}`, value: `${isbroke}`, inline: true },
            { name: `Bed ${bed}`, value: `${hasbed}`, inline: true },
            { name: `Fire Charge ${charge}`, value: `${hasfirech}`, inline: true },
            { name: `Fire Resistance ${fireres}`, value: `${hasfireres}`, inline: true },
            { name: `Ink Sac ${ink}`, value: `${hasink}`, inline: true },
            { name: `Trust Status ${trust}`, value: `${istrusted}`, inline: true },
            { name: `Alive Status ${alive}`, value: `${isalive}`, inline: true },
            { name: `Operator Status ${op}`, value: `${isopped}`, inline: true },

          )
          .setTimestamp()
        message.channel.send(Pembed)



      }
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



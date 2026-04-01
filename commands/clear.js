const talkedRecently = new Set()
module.exports = {
  name: 'clear',
  description: "this is a ping command!",
  execute(message, args, client) {
    try {
    const owner = "<@725868682659495977>"
    const pingmember = message.mentions.members.first()
    const item = args.slice(1).shift().toLowerCase()
    const nametag = message.guild.roles.cache.find(r => r.name == "nametag")
    const bone = message.guild.roles.cache.find(r => r.name == "ghost")
    const broke = message.guild.roles.cache.find(r => r.name == "broke")
    const bed = message.guild.roles.cache.find(r => r.name == "bed")
    const firecharge = message.guild.roles.cache.find(r => r.name == "firecharge")
    const fireres = message.guild.roles.cache.find(r => r.name == "fireres")
    const safe = message.guild.roles.cache.find(r => r.name == "safe")
    const ink = message.guild.roles.cache.find(r => r.name == "ink")
    const blast = message.guild.roles.cache.find(r => r.name == "blast furnace")

    if (talkedRecently.has(message.author.id)) {
      return;
    }
    if (!message.member.roles.cache.some(r => r.name == "opped") || `${message.member}` !== owner) {
      message.channel.send("You are not opped")
    } else if (message.member.roles.cache.some(r => r.name == "opped") || `${message.member}` == owner) {
      if (!pingmember) {
        message.channel.send("Ping the person you want to execute this command on")
        return;
      } else if (!item) {
        message.channel.send("What are you clearing this person?")
      } else if (pingmember && item) {
        try {
          if (item == "bone") {
            if (!pingmember.roles.cache.some(r => r.name == "ghost")) {
              (pingmember.roles.add(bone))
              message.channel.send(`Successfully cleared ${item} from ${pingmember}`)
            } else { message.channel.send('User does not have this item') }
          } else if (item == "gold") {
            if (!pingmember.roles.cache.some(r => r.name == "broke")) {
              (pingmember.roles.add(broke))
              message.channel.send(`Successfully cleared ${item} from ${pingmember}`)
            } else { message.channel.send('User does not have this item') }
          } else if (item == "blast_furnace") {
            if (pingmember.roles.cache.some(r => r.name == "blastfurnace")) {
              (pingmember.roles.remove(blast))
              message.channel.send(`Successfully cleared ${item} from ${pingmember}`)
            } else { message.channel.send('User does not have this item') }
          } else if (item == "bed") {
            if (pingmember.roles.cache.some(r => r.name == "bed")) {
              (pingmember.roles.remove(bed))
              message.channel.send(`Successfully cleared ${item} from ${pingmember}`)
            } else { message.channel.send('User does not have this item') }
          } else if (item == "fire_res" || item == "fire_resistance") {
            if (pingmember.roles.cache.some(r => r.name == "fireres")) {
              (pingmember.roles.remove(fireres))
              message.channel.send(`Successfully cleared ${item} from ${pingmember}`)
            } else { message.channel.send('User does not have this item') }
          } else if (item == "fire_charge") {
            if (pingmember.roles.cache.some(r => r.name == "firecharge")) {
              (pingmember.roles.remove(firecharge))
              message.channel.send(`Successfully cleared ${item} from ${pingmember}`)
            } else { message.channel.send('User does not have this item') }
          } else if (item == "nametag") {
            if (pingmember.roles.cache.some(r => r.name == "nametag")) {
              (pingmember.roles.remove(nametag))
              message.channel.send(`Successfully cleared ${item} from ${pingmember}`)
            } else { message.channel.send('User does not have this item') }
          } else if (item == "ink_sac") {
            if (pingmember.roles.cache.some(r => r.name == "ink")) {
              (pingmember.roles.remove(ink))
              message.channel.send(`Successfully cleared ${item} from ${pingmember}`)
            } else { message.channel.send('User does not have this item') }
          } else if (item == "trust") {
            if (pingmember.roles.cache.some(r => r.name == "trust")) {
              (pingmember.roles.remove(safe))
              message.channel.send(`Successfully cleared ${item} from ${pingmember}`)
            } else { message.channel.send('User does not have this item') }
          } else {
            message.channel.send(`This is not a valid item to clear`)
          }
        } catch (error) { message.channel.send("User does not have this item!") }
      } else {
        message.channel.send("This is not a valid item to clear")
          .then(message.react("<:what:954475719994523709>"))
      }
      // the user can type the command ... your command code goes here :)

      // Adds the user  the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 2000);
    }
  } catch(error) { message.channel.send("Make sure you provide both a valid pinged member and a valid item name") }
      }
}




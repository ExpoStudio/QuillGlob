const talkedRecently = new Set()
module.exports = {
  name: 'give',
  description: "this is a ping command!",
  execute(message, args, client) {

    try {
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
    if (!message.member.roles.cache.some(r => r.name == "opped")) {
      message.channel.send("You are not opped")
    } else if (message.member.roles.cache.some(r => r.name == "opped")) {
      if (!pingmember) {
        message.channel.send("Ping the person you want to execute this command on")
        return;
      } else if (!item) {
        message.channel.send("What am i giving this person?")
      } else if (pingmember && item) {
        try {
          if (item == "bone") {
            if (pingmember.roles.cache.some(r => r.name == "ghost")) {
              (pingmember.roles.remove(bone))
              message.channel.send(`Successfully gave ${item} to ${pingmember}`)
            } else { message.channel.send('User already has this item') }
          } else if (item == "gold") {
            if (pingmember.roles.cache.some(r => r.name == "broke")) {
              (pingmember.roles.remove(broke))
              message.channel.send(`Successfully gave ${item} to ${pingmember}`)
            } else { message.channel.send('User already has this item') }
          } else if (item == "blast_furnace") {
            if (!pingmember.roles.cache.some(r => r.name == "blastfurnace")) {
              (pingmember.roles.add(blast))
              message.channel.send(`Successfully gave ${item} to ${pingmember}`)
            } else { message.channel.send('User already has this item') }
          } else if (item == "bed") {
            if (!pingmember.roles.cache.some(r => r.name == "bed")) {
              (pingmember.roles.add(bed))
              message.channel.send(`Successfully gave ${item} to ${pingmember}`)
            } else { message.channel.send('User already has this item') }
          } else if (item == "fire_res" || item == "fire_resistance") {
            if (!pingmember.roles.cache.some(r => r.name == "fireres")) {
              (pingmember.roles.add(fireres))
              message.channel.send(`Successfully gave ${item} to ${pingmember}`)
            } else { message.channel.send('User already has this item') }
          } else if (item == "fire_charge") {
            if (!pingmember.roles.cache.some(r => r.name == "firecharge")) {
              (pingmember.roles.add(firecharge))
              message.channel.send(`Successfully gave ${item} to ${pingmember}`)
            } else { message.channel.send('User already has this item') }
          } else if (item == "nametag") {
            if (!pingmember.roles.cache.some(r => r.name == "nametag")) {
              (pingmember.roles.add(nametag))
              message.channel.send(`Successfully gave ${item} to ${pingmember}`)
            } else { message.channel.send('User already has this item') }
          } else if (item == "ink_sac") {
            if (!pingmember.roles.cache.some(r => r.name == "ink")) {
              (pingmember.roles.add(ink))
              message.channel.send(`Successfully gave ${item} to ${pingmember}`)
            } else { message.channel.send('User already has this item') }
          } else if (item == "trust") {
            if (!pingmember.roles.cache.some(r => r.name == "trust")) {
              (pingmember.roles.add(safe))
              message.channel.send(`Successfully gave ${item} to ${pingmember}`)
            } else { message.channel.send('User already has this item') }
          } else {
            message.channel.send(`This is not a valid item to give`)
          }
        } catch (error) { message.channel.send("User already has this item!") }
      } else {
        message.channel.send("This is not a valid item to give")
          .then(message.react("<:what:954475719994523709>"))
      }
      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 2000);
    }
  } catch(error) { message.channel.send("Make sure you provide both a valid user and a valid item name") }
}
}





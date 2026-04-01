const Discord = require("discord.js")

const talkedRecently = new Set()
module.exports = {
  name: 'botban',
  description: "this is a ping command!",
  execute(message, args) {
    const owner = "<@725868682659495977>"
    const botbanmember = message.mentions.members.first()
    const reason = args.slice(1).join(' ')
    const botbanargs = args[1]

    console.log(`${botbanmember}`)

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Holey shard. How many people angred you!? Chill out fam (2:00)`);
    } else if (!message.member.roles.cache.some(r => r.name == "opped")) {
      return message.channel.send("Unable to perform this command; you are not opped")
    } else {
      if (botbanmember == undefined) {
        message.channel.send(`Unidentified User: Remember that you need to specify what user you are trying to ban (This bans them from using the bot, not the server)`)

      } else if (botbanmember == message.member) {
        message.channel.send(`WoW Oh mY GoSh, Im ${message.member.user} aNd i ThInK Im sOOoOoO FuNnY. Stop trying to ban yourself`)
      } else if (`${botbanmember}` == owner){
        message.channel.send("You cannot ban the developer from using the bot. Nice try")

      } else if (!args[1]) {
        message.channel.send("You need to provide a reason to ban this user").then(console.log("message"));
        return

      } else {
        if (reason) {
          if (botbanmember.roles.cache.some(r => r.name == `banned`)) {
            message.channel.send("This user is already banned. If you wish to unban, use the (-pardon) command").then(message.delete());
            return;
          } else if (!botbanmember.roles.cache.some(r => r.name == `banned`) && reason) {

            const botbanned = new Discord.MessageEmbed()
              .setTitle("Woooww")
              .setDescription(`Command Operator ${message.member.user.tag} has ***BANNED*** ${botbanmember}`)
              .addFields(
                { name: "Affected User", value: `${botbanmember}: This user can no use squillglob commands O_O`, inline: true },
                { name: "Reason", value: `"${reason}"`, inline: true }
              )
              .setColor(`#FF0000`)
              .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
              .setFooter("This command was executed")
              .setTimestamp(Date.now())

            const botbannedrole = message.guild.roles.cache.find(role => role.name === `banned`)
            try { message.channel.send(botbanned).then(botbanmember.roles.add(botbannedrole)) } catch (error) { message.channel.send("The ban role isnt being added") }
          } else { message.channel.send("What are you even talking about kid!?") }
        }
      }

      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 120000);
    }
  }
}

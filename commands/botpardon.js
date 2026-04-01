const Discord = require("discord.js")

const talkedRecently = new Set()
module.exports = {
  name: 'botpardon',
  description: "this is a ping command!",
  execute(message, args) {
    const botpardonmember = message.mentions.members.first()
    const reason = args.slice(1).join(' ')
    console.log(`${botpardonmember}`)

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Holey shard. How many people angred you!? Chill out fam (2:00)`);
    } else if (!message.member.roles.cache.some(r => r.name == "opped")) {
      return message.channel.send("Unable to perform this command; you are not opped")
    } else {
      if (botpardonmember == undefined) {
        message.channel.send(`Unidentified User: Remember that you need to specify what user you are trying to pardon (This unbans them from using the bot, not the server)`)

      } else if (botpardonmember == message.member) {
        message.channel.send(`You cannot unban yourself idiot.`)

      } else if (!args[1]) {
        message.channel.send("You provided a reason to ban this user, now provide one to unban them").then(console.log("message"));
        return

      } else {
        if (reason) {
          if (!botpardonmember.roles.cache.some(r => r.name == `banned`)) {
            message.channel.send("This user is not banned. If you wish to ban, use the (-ban) command").then(message.delete());
            return;
          } else if (botpardonmember.roles.cache.some(r => r.name == `banned`) && reason) {

            const botpardonned = new Discord.MessageEmbed()
              .setTitle("Woooww")
              .setDescription(`Command Operator ${message.member.user.tag} has ***PARDONED*** ${botpardonmember}`)
              .addFields(
                { name: "Affected User", value: `${botpardonmember}: This user can use squillglob commands again`, inline: true },
                { name: "Reason", value: `"${reason}"`, inline: true }
              )
              .setColor(`#FF0000`)
              .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
              .setFooter("This command was executed")
              .setTimestamp(Date.now())

            const botpardonnedrole = message.guild.roles.cache.find(role => role.name === `banned`)
            try { message.channel.send(botpardonned).then(botpardonmember.roles.remove(botpardonnedrole)) } catch (error) { message.channel.send("The ban role isnt being removed") }
          } else { message.channel.send("What are you even talking about kid!?") }
        }
      }


      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 120000);
    }
  }
}
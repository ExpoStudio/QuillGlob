const Discord = require("discord.js")

const talkedRecently = new Set()
module.exports = {
  name: 'cblock',
  description: "this is a ping command!",
  execute(message, args) {
    const blockmember = message.mentions.members.first()
    const reason = args.slice(1).join(' ')
    const blockargs = args[1]

    console.log(`${blockmember}`)

    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`Holey shard. How many people angred you!? Chill out fam (15)`);

    } else if (blockmember == null) {
      message.channel.send(`Unidentified User: Remember that you need to specify what user you are trying to block. Additionally, this mentioned user cannot be a bot!`)


    } else if (blockmember == message.author.id) {
      message.channel.send(`You think you are so funny... Stop trying to block yourself`)

    } else if (!args[1]) {
      message.channel.send("You need to provide a reason to block this user").then(console.log("mesage"));
      return

    } else {
      if (args[1]) {
        if (blockmember.roles.cache.some(r => r.name == `blocked:<@${message.author.id}>`)) {
          message.channel.send("The user you have requested has blocked you first").then(message.delete());
          return;

        } else if (message.member.roles.cache.some(r => r.name == `blocked:${blockmember}`)) {
          message.channel.send("The user you have requested to block has already been blocked by you.")
          return;

        } if (blockmember || blockargs) {


          const blocked = new Discord.MessageEmbed()
            .setTitle("NO MORE FORTNITE")
            .setDescription(`${message.member.user.tag} has ***BLOCKED*** ${blockmember}`)
            .addFields(
              { name: "Affected User", value: `${blockmember}: This user can no longer call you`, inline: true },
              { name: "Reason", value: `"${reason}"`, inline: true }
            )
            .setColor(`#FF0000`)
            .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
            .setFooter("This command was executed")
            .setTimestamp(Date.now())

          const blockedrole = message.guild.roles.cache.find(role => role.name === `blocked:${blockmember.user.tag}`)
          if (message.guild.roles.cache.find(r => r.name == `blocked:${blockmember.user.tag}`)) {
            console.log("Role already exists")
            try { message.channel.send(blocked).then(message.delete()).then(message.member.roles.add(blockedrole)) } catch (error) { message.channel.send("The block role isnt being added") }
          } else {
            message.guild.roles.create({
              data: {
                name: `blocked:${blockmember.user.tag}`,
                color: 'YELLOW'
              },
              reason: `"${reason}"`
            }); message.channel.send("User Registered, try sending the command again").then(message.delete())
          }


        }
      } else { message.channel.send("What are you even talking about kid!?") }
    }

    // the user can type the command ... your command code goes here :)

    // Adds the user to the set so that they can't talk for a minute
    talkedRecently.add(message.author.id);
    setTimeout(() => {
      // Removes the user from the set after a minute
      talkedRecently.delete(message.author.id);
    }, 15000);

  }
}



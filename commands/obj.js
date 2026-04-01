
const talkedRecently = new Set()
module.exports = {
  name: 'obj',
  description: 'gota learn sau firts',
  execute(message, args, client) {
    const Discord = require('discord.js');
    let messageArgs = args.join(" ")
    if (talkedRecently.has(message.author.id)) {
      message.channel.send(`If you keep calling out people for things that are "wrong", then your say in things will begin to fade as ***NO ONE WILL TRUST YOUUUUUUUUUU***. Just wait to plead your next case (35)`);

    } else if (message.member.roles.cache.some(role => role.name === 'foul')) {
      let comehere = 'Chances are, you are recieving this because you have done something foul I didnt like. Therefore, your opinion doesnt matter'
      message.reply(comehere)

    } else if (!messageArgs) {
      message.channel.send('Hey dude! Did you know you can acctually SAY what you want to object AFTER you type the command? Crazy right? Just a heads up.')
      const embed = new Discord.MessageEmbed()
        .setColor('#FF0000')
        .setTitle('OBJECTION')
        .setDescription('I OBJECT YOUR HONOR')
        .setImage('https://cdn.discordapp.com/attachments/556643180188008461/839597554425135114/image0.gif')
        .setTimestamp()
        .setFooter('Note that this objection card is proven invalid IF the objected statement supports / has good things to say about race, gender, any type of suffrage or rights or if it is against bad and major events like the holocaust, 9/11, or any other tragic event or horrific event. It is also invalid if the "objected" statement revolves around supporting any civil rights movements or against any horrific events like slavery. The "Support" for these types of things is not funny and you are proven to be a genuine forking deuche bag if you acctually support them. This case was resolved');
      message.reply(embed);
      //'<@&554765130462789714>' nintendbros rp;e


    } else {
      const embed = new Discord.MessageEmbed()
        .setColor('#FF0000')
        .setTitle('OBJECTION')
        .setDescription('I OBJECT YOUR HONOR')
        .setThumbnail("https://cdn.discordapp.com/avatars/" + message.author.id + "/" + message.author.avatar + ".jpeg")
        .addFields(
          { name: 'Pleaded Case', value: `Your honor, the following opinion - ${messageArgs} - Is not correct, and I can prove it to you`, inline: true },
          { name: '\u200B', value: '\u200B' },
          { name: "The Defendant's case", value: `${messageArgs}`, inline: true },
          { name: ' < ', value: '<=', inline: true },
          { name: 'Proof', value: 'Due to the discrepencies of Joe-Con law, As cited from Source 48935 - titled "The most reliable source in the world" - paragraph 45, line 485, this viewpoint is automatically incorrect. {Terms and conditions apply, read the footer below}', inline: true },
        )
        .setImage('https://cdn.discordapp.com/attachments/556643180188008461/839597554425135114/image0.gif')
        .setTimestamp()
        .setFooter('Note that this objection card is proven invalid IF the objected statement supports / has good things to say about race, gender, any type of suffrage or rights or if it is against bad and major events like the holocaust, 9/11, or any other tragic event or horrific event. It is also invalid if the "objected" statement revolves around supporting any civil rights movements or against any horrific events like slavery. The "Support" for these types of things is not funny and you are proven to be a genuine forking deuche bag if you acctually support them. This case was resolved');
      message.reply(embed)

    }




    // messageArgs






    // Let's pretend you mentioned the user you want to add a role to (!addrole @euser Role Name):




    // the user can type the command ... your command code goes here :)

    // Adds the user to the set so that they can't talk for a minute
    talkedRecently.add(message.author.id);
    setTimeout(() => {
      // Removes the user from the set after a minute
      talkedRecently.delete(message.author.id);
    }, 35000);
  }
}

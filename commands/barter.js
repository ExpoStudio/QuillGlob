const talkedRecently = new Set()
const mining = new Set()
const goldLost = require('../index')
const death = 'was slain by piglin'
module.exports = {
  name: 'barter',
  description: "door",
  execute(message, args) {

    mineargs = args.slice(0).join(" ")

    if (mining.has(message.author.id) && mineargs == "mine") {
      message.channel.send("No need to spam the command, you are already mining");
      talkedRecently.delete(message.author.id);
      return;
    } else {
      if (mining.has(message.author.id)) {
        message.channel.send("You cannot use this while you are mining")
        return;
      }

    } if (talkedRecently.has(message.author.id) & mineargs == "mine") {
      message.channel.send(`Chill out.`)
      return;
    } else if (talkedRecently.has(message.author.id) & (message.member.roles.cache.some(role => role.name == "blast furnace"))) {
      message.channel.send(`Woah! You have a blast furnace!? Your smelting times have been cut in half! [if you are still on cooldown from not having a blast furnace you will still have to wait] (4)`);
      return;
    } else if (talkedRecently.has(message.author.id) & (message.member.roles.cache.some(role => role.name !== "blast furnace") & (message.member.roles.cache.some(role => role.name !== "broke")))) {
      message.channel.send(`The Gold ore you mined is still smelting in the Furnace! Wait until it is done. Piglins dont barter with gold ore, they steal it. (8)`);
      return;
    } else {

      /////////////////////////MINIGN////////////////////
      const Discord = require('discord.js')
      if (!message.member.roles.cache.some(r => r.name == "broke") && mineargs == "mine") {
        message.channel.send('You dont need to go mining, you already have gold')

      } else {
        if (mineargs == "mine" && message.member.roles.cache.some(r => r.name == "broke")) {

          message.channel.send(`${message.member.user.tag}, you dont have any gold. You need to go mining. (20)`)
          const broke = message.guild.roles.cache.find(r => r.name === "broke")
          const fireres = message.guild.roles.cache.find(r => r.name === "fireres")
          mining.add(message.author.id); setTimeout(function() { message.channel.send("You have started mining") }, 1600)

          const fill = "f"
          const diedmining = "diedwhilemining"
          const diedlava = "doveinlava"
          const diedmob = "jumpedbymobs"
          const goldstolen = "goldstolen"
          const diedexit = "dieduponexit"
          const diedladder = "diedladder"
          const messages = [fill, fill, fill, fill, fill, fill, fill, fill, fill, fill, diedmob, diedmining, diedlava, goldstolen, diedexit, fill, diedladder]
          const randomMessage = messages[Math.floor(Math.random() * messages.length)]
          console.log(randomMessage)

          if (randomMessage == diedlava) {
            if (message.member.roles.cache.some(r => r.name == "FireRes")) {
              setTimeout(function() {
                mining.delete(message.author.id);
                message.channel.send(`Woah! Usually you wouldve died in the lava`);
              }, 16000)
              setTimeout(() => { message.channel.send("But since you had fire res on you, you survived!"); message.member.roles.remove(fireres); message.member.roles.remove(broke) }, 17000);


            } else {// Died in lava
              setTimeout(function() {
                mining.delete(message.author.id);
                message.channel.send(`${message.member.user} tried to swim in lava`);
              }, 14000)
              setTimeout(() => { message.channel.send("Unfortunitely, you were not able to make it back from the trip alive") }, 15000);
            }
          } else if (randomMessage == diedexit) {
            setTimeout(function() {
              // Removes the user from the set after a minute
              mining.delete(message.author.id); message.channel.send(`${message.member.user} fell from a high place`);
            }, 20000)
            setTimeout(() => { message.channel.send("Unfortunitely, upon exiting the cave, you fell into another massive cave") }, 22000);

          } else if (randomMessage == diedmining) {
            setTimeout(function() {
              // Removes the user from the set after a minute
              mining.delete(message.author.id); message.channel.send(`${message.member.user} was impaled on a stalagmite`);
            }, 14000)
            setTimeout(() => { message.channel.send("Watch where you walk next time noob") }, 15000);

          } else if (randomMessage == diedladder) {

            setTimeout(function() {
              // Removes the user from the set after a minute
              mining.delete(message.author.id); message.channel.send(`${message.member.user} fell off a ladder`);
            }, 20000)
            setTimeout(() => { message.channel.send("<:what:954475719994523709> L Bozo. Ngl thats kinda funny") }, 21000);

          } else if (randomMessage == diedmob) {

            setTimeout(function() {
              // Removes the user from the set after a minute
              mining.delete(message.author.id); message.channel.send(`${message.member.user} was slain by zombie`);
            }, 10000)
            setTimeout(() => { message.channel.send("Unfortunitely, you were jumped by a gang of mobs") }, 12000);

          } else if (randomMessage == goldstolen) {

            setTimeout(function() {
              // Removes the user from the set after a minute
              mining.delete(message.author.id); message.channel.send(`${message.member.user}, you are finally back from your mining trip and you have accumulated enough gold to barter again!`);
            }, 10000)
            setTimeout(() => { message.channel.send("Unfortunitely though, someone decided it would be funny to steal all of your gold") }, 11000);

          } else if (randomMessage == fill) {

            setTimeout(function() {
              // Removes the user from the set after a minute
              mining.delete(message.author.id); message.member.roles.remove(broke); message.channel.send(`${message.member.user}, you are finally back from your mining trip and you have accumulated enough gold to barter again!`);
            }, 20000);



          }
        } else {

          if (!mineargs) {
            if (message.member.roles.cache.some(r => r.name == "broke")) {
              message.channel.send('You dont have any gold. Youll need to go mining (-barter mine) <:ingottem:838723949445644309>')
            }
            else if (message.content == "-barter") {
              const barterlost = new Discord.MessageEmbed()
                .setColor('#808080')
                .setTitle('Yikes')
                .setDescription('You recieved garbage!')
                .setThumbnail('https://static.wikia.nocookie.net/minecraft/images/0/01/PiglinHoldingGold.png/revision/latest?cb=20200701055910')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'Gravel <:gravel:838719152730406922> ', inline: true },
                  { name: 'Result', value: 'You really got folded <:ingottem:838723949445644309>', inline: true },
                )
                .setImage('https://static.wikia.nocookie.net/minecraft_gamepedia/images/9/9d/Gravel_JE5_BE4.png/revision/latest/scale-to-width-down/150?cb=20200315183831')
                .setTimestamp()
                .setFooter('At least you have gravel toward arrows', 'https://static.wikia.nocookie.net/minecraft/images/0/01/PiglinHoldingGold.png/revision/latest?cb=20200701055910');


              const barterlostkilled = new Discord.MessageEmbed()
                .setColor('#FF0000')
                .setTitle('Yuh Oh!')
                .setDescription('The other piglins dont like you bro')
                .setThumbnail('https://u.cubeupload.com/UlsPPi/thebestthing.gif')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'Since you werent wearing gold, you managed to "distract" one of them and collect string <:String:841445310278402079>', inline: true },
                  { name: 'Result', value: 'You lost all your gold', inline: true },
                )
                .setImage('https://static.wikia.nocookie.net/minecraft_gamepedia/images/d/d8/Piglin_with_Crossbow_targeting_BE.png/revision/latest?cb=20200321045430')
                .setTimestamp()
                .setFooter('Imagine not wearing gold. Now they are going to take it all.', 'https://u.cubeupload.com/UlsPPi/thebestthing.gif');


              const barterlostnobirches = new Discord.MessageEmbed()
                .setColor('#FFFFFF')
                .setTitle('LOL')
                .setDescription('YOU RECIEVED 0 BIRCHES!!!')
                .setThumbnail('https://static.wikia.nocookie.net/minecraft_gamepedia/images/7/76/Piglin_Attacking_with_melee_weapon.png/revision/latest?cb=20200531214111')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'No Birches.', inline: true },
                  { name: 'Result', value: ':(', inline: true },
                )
                .setImage('https://static.wikia.nocookie.net/minecraft-earth/images/d/d7/Birch_Log.png/revision/latest?cb=20191115034714')
                .setTimestamp()
                .setFooter('You are lonely as frick my guy. Get some birches.');


              const barterwon = new Discord.MessageEmbed()
                .setColor('#faf500')
                .setTitle('You Cashed Out!')
                .setDescription('You just bartered and cashed out!')
                .setThumbnail('https://static.wikia.nocookie.net/minecraft/images/0/01/PiglinHoldingGold.png/revision/latest?cb=20200701055910')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'Ender Pearls <:ender:838719152478617621>', inline: true },
                  { name: 'Result', value: 'You cashed out!', inline: true },
                )
                .setImage('https://static.wikia.nocookie.net/minecraft_gamepedia/images/f/f6/Ender_Pearl_JE3_BE2.png/revision/latest/scale-to-width-down/150?cb=20200512195721')
                .setTimestamp()
                .setFooter('Talk about dream luck', 'https://u.cubeupload.com/UlsPPi/thebestthing.gif');


              const barterlostfirecharge = new Discord.MessageEmbed()
                .setColor('#FFA500')
                .setTitle('Barter')
                .setDescription('You recieved loot... sort of?')
                .setThumbnail('https://static.wikia.nocookie.net/minecraft/images/0/01/PiglinHoldingGold.png/revision/latest?cb=20200701055910')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'Fire Charge', inline: true },
                  { name: 'Result', value: 'This is ight <:ingottem:838723949445644309>', inline: true },
                )
                .setImage('https://static.wikia.nocookie.net/minecraft_gamepedia/images/3/3b/Fire_Charge_JE2_BE2.png/revision/latest?cb=20200518190046')
                .setTimestamp()
                .setFooter("You could use this to get up out of here")


              const barterloststring = new Discord.MessageEmbed()
                .setColor('#FFFFFF')
                .setTitle('Barter')
                .setDescription('You recieved loot!')
                .setThumbnail('https://static.wikia.nocookie.net/minecraft/images/0/01/PiglinHoldingGold.png/revision/latest?cb=20200701055910')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'String', inline: true },
                  { name: 'Result', value: 'Better luck Next Time <:ingottem:838723949445644309>', inline: true },
                )
                .setImage('https://static.wikia.nocookie.net/minecraft_gamepedia/images/1/1c/Tripwire_%28EW%29.png/revision/latest/scale-to-width-down/150?cb=20190910132648')
                .setTimestamp()
                .setFooter('atleast you have string toward making a bow', 'https://u.cubeupload.com/UlsPPi/thebestthing.gif');

              const barterlostobsi = new Discord.MessageEmbed()
                .setColor('#6a0dad')
                .setTitle('Barter')
                .setDescription('You recieved loot!')
                .setThumbnail('https://static.wikia.nocookie.net/minecraft/images/0/01/PiglinHoldingGold.png/revision/latest?cb=20200701055910')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'Obsidian', inline: true },
                  { name: 'Result', value: 'Not too shabby <:ingottem:838723949445644309>', inline: true },
                )
                .setImage('https://static.wikia.nocookie.net/minecraft_gamepedia/images/9/99/Obsidian_JE3_BE2.png/revision/latest?cb=20200124042057')
                .setTimestamp()
                .setFooter('Hey, atleast you can get the heck out of here', 'https://u.cubeupload.com/UlsPPi/thebestthing.gif');

              const barterlostfireres = new Discord.MessageEmbed()
                .setColor('#FFA500')
                .setTitle('Barter')
                .setDescription('You recieved loot!')
                .setThumbnail('https://static.wikia.nocookie.net/minecraft/images/0/01/PiglinHoldingGold.png/revision/latest?cb=20200701055910')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'Potion of Fire Resistance', inline: true },
                  { name: 'Result', value: 'This is pretty good! <:ingottem:838723949445644309>', inline: true },
                )
                .setImage('https://static.wikia.nocookie.net/minecraft_gamepedia/images/1/1f/Fire_Resistance_JE2_BE2.png/revision/latest/scale-to-width-down/180?cb=20210224074305')
                .setTimestamp()
                .setFooter("You wont need to take fire damage anymore")

              const bartersammed = new Discord.MessageEmbed()
                .setColor('#faf500')
                .setTitle('HOLY MOLY')
                .setDescription('You literally just got robbed')
                .setThumbnail('https://u.cubeupload.com/UlsPPi/thebestthing.gif')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'You recieved nothing', inline: true },
                  { name: 'Result', value: 'You were not lucky fam <:ingottem:838723949445644309>', inline: true },
                )
                .setImage('https://u.cubeupload.com/UlsPPi/thebestthing.gif')
                .setTimestamp()
                .setFooter('Uh... no comment??', 'https://u.cubeupload.com/UlsPPi/thebestthing.gif');



              const barterink = new Discord.MessageEmbed()
                .setColor('#000000')
                .setTitle('Barter')
                .setDescription('You recieved loot!')
                .setThumbnail('https://static.wikia.nocookie.net/minecraft/images/0/01/PiglinHoldingGold.png/revision/latest?cb=20200701055910')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'Ink Sac', inline: true },
                  { name: 'Result', value: 'If you couldnt before, you can now perform "-print" actions! <:ingottem:838723949445644309>', inline: true },
                )
                .setImage('https://static.wikia.nocookie.net/minecraft_gamepedia/images/c/c6/Ink_Sac_JE2_BE2.png/revision/latest?cb=20190524232350')
                .setTimestamp()
                .setFooter('At least you dont need to go hunting for cyan, yellow and magenta', 'https://u.cubeupload.com/UlsPPi/thebestthing.gif');



              const barternametag = new Discord.MessageEmbed()
                .setColor('#F5F5DC')
                .setTitle('Barter')
                .setDescription('You recieved loot!')
                .setThumbnail('https://static.wikia.nocookie.net/minecraft/images/0/01/PiglinHoldingGold.png/revision/latest?cb=20200701055910')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'Name Tag', inline: true },
                  { name: 'Result', value: 'This is pretty good! <:ingottem:838723949445644309>', inline: true },
                )
                .setImage('https://static.wikia.nocookie.net/minecraft_gamepedia/images/0/05/Name_Tag_JE2_BE2.png/revision/latest?cb=20191229205433')
                .setTimestamp()
                .setFooter("This item's use is special", 'https://u.cubeupload.com/UlsPPi/thebestthing.gif');


              const barterbone = new Discord.MessageEmbed()
                .setColor('#F5F5DC')
                .setTitle('Barter')
                .setDescription('You recieved eh..')
                .setThumbnail('https://static.wikia.nocookie.net/minecraft/images/0/01/PiglinHoldingGold.png/revision/latest?cb=20200701055910')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'Bone', inline: true },
                  { name: 'Result', value: 'Eh! <:ingottem:838723949445644309>', inline: true },
                )
                .setImage('https://static.wikia.nocookie.net/minecraft_gamepedia/images/3/3a/Bone_JE3_BE2.png/revision/latest?cb=20190501043304')
                .setTimestamp()
                .setFooter("You cant tame wolves??", 'https://u.cubeupload.com/UlsPPi/thebestthing.gif');


              const barterbed = new Discord.MessageEmbed()
                .setColor('#F5F5DC')
                .setTitle('Barter')
                .setDescription('You recieved uh.. What!?')
                .setThumbnail('https://static.wikia.nocookie.net/minecraft/images/0/01/PiglinHoldingGold.png/revision/latest?cb=20200701055910')
                .addFields(
                  { name: 'Expected Barter Result', value: 'Ender Pearls <:ender:838719152478617621>' },
                  { name: '\u200B', value: '\u200B' },
                  { name: 'Item Recieved', value: 'Bed', inline: true },
                  { name: 'Result', value: 'what!!??! <:ingottem:838723949445644309>', inline: true },
                )
                .setImage('https://static.wikia.nocookie.net/minecraft_gamepedia/images/0/09/White_Bed_%28N%29.png/revision/latest?cb=20220105083324')
                .setTimestamp()
                .setFooter("atleast you can respawn? Just.. not in the nether", 'https://u.cubeupload.com/UlsPPi/thebestthing.gif');




              const messages = [barterwon, barterbone, barterwon, bartersammed, barterlost, barterlostkilled, barterbed, barterlostfirecharge, barternametag, barterloststring, barterlostobsi, barterbone, barterink, barterlostkilled, barterlostnobirches, barterlostfirecharge, barterlostfireres, barterbed, bartersammed, barterbed, barterlostkilled, barterlost, bartersammed, barterwon, barterlostfirecharge, barterbone, barterbed, barternametag, barterlostkilled, barterloststring, barterink, barterlostnobirches, barternametag, barterlostfireres, barternametag, barterlostobsi, barterink, barterlost, barterlostfirecharge, barterbone]
              const randomMessage = messages[Math.floor(Math.random() * messages.length)];

              message.channel.send(randomMessage).then((sentMessage) => sentMessage.react("<:ingottem:838723949445644309>"))
              if (randomMessage == barterlostkilled) {
                const messages = [`${message.member.user} was shot by piglin`, `${message.member.user} was slain by piglin`]
                const randomMessage = messages[Math.floor(Math.random() * messages.length)];
                const broke = message.guild.roles.cache.find(r => r.name === "broke")
                const blast = message.guild.roles.cache.find(r => r.name === "blast furnace")
                const nametag = message.guild.roles.cache.find(r => r.name === "nametag")
                const ghost = message.guild.roles.cache.find(r => r.name === "ghost")
                let ink = message.guild.roles.cache.find(r => r.name === "ink")
                let fireres = message.guild.roles.cache.find(r => r.name === "fireres")
                let bed = message.guild.roles.cache.find(r => r.name === "bed")
                let firecharge = message.guild.roles.cache.find(r => r.name === "firecharge")
                message.channel.send(randomMessage).then(message.member.roles.add(broke)).then(message.member.roles.remove(blast)).then(message.channel.send(` Since you died, you lost all of your gold, items, and you've also lost your blast furnace ability. Use (-barter mine) to begin mining.`))
                if (message.member.roles.cache.some(r => r.name == "bed")) {
                  message.channel.send("Since you had a bed, you were able to respawn and successfully recover your things")
                } else {
                  try { message.member.roles.remove(bed) } catch (error) { return }
                  try { message.member.roles.remove(firecharge) } catch (error) { return }
                  try { message.member.roles.remove(nametag) } catch (error) { return }
                  try { message.member.roles.remove(ink) } catch (error) { return }
                  message.member.roles.add(ghost)
                  message.channel.send("Most of your items were lost!")
                }
              } else if (randomMessage == barterink) {
                const ink = message.guild.roles.cache.find(r => r.name === "ink")
                if (!message.member.roles.cache.some(r => r.name == "ink")) {
                  message.member.roles.add(ink).then(message.channel.send("Congrats! You found Ink! If you couldnt before, you can now use -print commands!").then(message.channel.send("Note that executing any print command will result in the spamming of messages briefly to form an ASCII image.")))
                }
              } else if (randomMessage == barternametag) {
                const nametag = message.guild.roles.cache.find(r => r.name === "nametag")
                message.member.roles.add(nametag).then(message.channel.send("Woah! Congratulations, you found a name tag! If you dont know, you can use this nametag to rename any user (-nametag). If I have a lower role of order than the user you are trying to rename, they cannot be renamed."))

              } else if (randomMessage == barterbone) {
                const ghost = message.guild.roles.cache.find(r => r.name === "ghost")
                if (message.member.roles.cache.some(r => r.name == "ghost")) {
                  message.channel.send("You have found the remaining bones to your body and can now bring yourself back to life. command)").then(message.member.roles.remove(ghost))

                }
              } else if (randomMessage == barterbed) {
                const bed = message.guild.roles.cache.find(r => r.name === "bed")
                if (!message.member.roles.cache.some(r => r.name == "bed")) {
                  message.channel.send("You have found a bed! Upon death, you will immediately respawn, which means you wont have to barter for bones anymore!").then(message.member.roles.add(bed))
                } if (message.member.roles.cache.some(r => r.name == "ghost")) {
                  let ghost = message.guild.roles.cache.some(r => r.name == "ghost")
                  message.channel.send("Since you now have a bed, you were able to respawn and bring yourself back to life!").then(message.member.roles.remove(ghost))
                }
              } else if (randomMessage == barterlostobsi) {
                const safe = message.guild.roles.cache.find(r => r.name === "safe")
                if (!message.member.roles.cache.some(r => r.name == "safe")) {
                  message.channel.send("Your trust with the crewmates is strong like obsidian. You are now guaranteed not an imposter").then(message.member.roles.add(safe))

                }
              } else if (randomMessage == barterwon) {
                const safe = message.guild.roles.cache.find(r => r.name === "safe")
                if (!message.member.roles.cache.some(r => r.name == "safe")) {
                  message.channel.send("Bringing back a stash of enderpearls has built trust with your peers. You are now guaranteed not an imposter").then(message.member.roles.add(safe))

                }
              } else if (randomMessage == barterlostfireres) {
                const fireres = message.guild.roles.cache.find(r => r.name === "fireres")
                if (!message.member.roles.cache.some(r => r.name == "fireres")) {
                  message.channel.send("Woah, You found a fire resistance potion. This will come in handy").then(message.member.roles.add(fireres))

                }
              } else if (randomMessage == barterlostfirecharge) {
                const firecharge = message.guild.roles.cache.find(r => r.name === "firecharge")
                if (!message.member.roles.cache.some(r => r.name == "firecharge")) {
                  message.channel.send("Woah, You found a fire charge! Now you can kill someone with fire!").then(message.member.roles.add(firecharge))

                }
              }


            } else {
              if (mineargs !== "mine") { message.channel.send("That is most certainly not a valid command") }

            }
            // the user can type the command ... your command code goes here :)

            // Adds the user to the set so that they can't talk for a minute
            if (message.member.roles.cache.some(role => role.name === 'blast furnace')) {
              talkedRecently.add(message.author.id);
              setTimeout(() => {
                // Removes the user from the set after a minute
                talkedRecently.delete(message.author.id);
              }, 4000);
            } else {
              if (message.member.roles.cache.some(r => r.name == "broke")) {
                return;
              } else {
                talkedRecently.add(message.author.id);
                setTimeout(() => {
                  // Removes the user from the set after a minute
                  talkedRecently.delete(message.author.id);
                }, 8000);
              }
            }
          }
        }
      }
    }
  }
}


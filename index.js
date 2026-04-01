const Discord = require('discord.js');
const Commando = require('discord.js-commando')
const { VoiceConnection } = require('discord.js')
const client = new Discord.Client();
const path = require('path')
const notResponding = new Set()
const goldLost = new Set()

const prefix = '-';

const fs = require('fs');
const { setTimeout } = require('timers');


client.commands = new Discord.Collection();
client.cooldowns = new Discord.Collection();
const commandFiles = fs.readdirSync('./commands/').filter(file => file.endsWith('.js'));
for (const file of commandFiles) {
  const command = require(`./commands/${file}`);

  client.commands.set(command.name, command);
}


client.once('ready', () => {
  console.log("You were most likely to... Suck eggs during highschool")
  client.user.setActivity("Software Made by ESI© productions. Squillglob version 5.5.");
  //Software Made by ESI© productions. Credit for creation to SquiddyBoi Studios©. Squillglob version 5.2
});
const owner = "<@725868682659495977>"
client.on('message', message => {
  if (!message.content.startsWith(prefix) || message.author.bot) return;

  const args = message.content.slice(prefix.length).split(" ");
  const command = args.shift().toLowerCase();
  const invalidcommand = args.slice(0).join(' ')

  if (command && message.member.roles.cache.some(r => r.name == "banned")) {
    const notresponding = "t"
    const notify = "Ur banned btw"
    const messages = [notresponding, notresponding, notify, notresponding, notify, notresponding, notresponding, notresponding, notresponding, notify, notify]
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    if (randomMessage == notresponding) {
      return;
    } else if (randomMessage == notify) {
      message.channel.send("You have been banned from using this bot. You will not be able to execute any command until you are pardoned.")
    }
  /*} else if (`<@${message.author.id}>` !== owner && !message.author.bot) {
    message.channel.send("This application is currently in Test Mode; only the developer can execute commands and functions during this phase. This has been implemented to prevent general error encounters during development, or annoyances due to malfunction - such as the unwanted spamming of messages")*/
  } else if (command === 'checkrole.exe') {
    message.channel.send("***Role Checker v1.4***")
    if (`<@${message.author.id}>` !== owner) {
      message.channel.send('Unable to boot. User has insufficient permissions')
    } else if (`<@${message.author.id}>` == owner) {
      message.channel.send("Loading...").then(setTimeout(function() { message.channel.send("Welcome to the Role Checker. This will scan your server, log and create the necessary roles for squillglob to work properly") }, 3000)).then(setTimeout(function() {
        message.channel.send("Additionally, if any few roles are missing, they will be added back")
      }, 5000)).then(setTimeout(function() { message.channel.send("The process will begin shortly...") }, 7000)).then(setTimeout(function() {


        //ROLE CHECKER INK
        try {
          if (!message.guild.roles.cache.find(r => r.name === "ink")) {
            message.guild.roles.create({
              data: {
                name: "ink",
                color: "gray"
              }, reason: "This role is needed for the -print command to function"
            }).then(console.log(`This role "ink" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "Lord Commander")) {
            console.log("This role has already been created!")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }


        //ROLE CHECKER BROKE
        try {
          if (!message.guild.roles.cache.find(r => r.name === "broke")) {
            message.guild.roles.create({
              data: {
                name: "broke",
                color: "gray"
              }, reason: "This role is needed for things like the barter command to work"
            }).then(console.log(`This role "broke" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "broke")) {
            console.log("This role has already been created!")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }


        //ROLE CHECKER BLAST FURNACE
        try {
          if (!message.guild.roles.cache.find(r => r.name === "blast furnace")) {
            message.guild.roles.create({
              data: {
                name: "blast furnace",
                color: "gray"
              }, reason: "This role is needed for the blast furnace ability to work"
            }).then(console.log(`This role "blast furnace" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "blast furnace")) {
            console.log("This role has already been created!")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }


        //ROLE CHECKER SAFE
        try {
          if (!message.guild.roles.cache.find(r => r.name === "safe")) {
            message.guild.roles.create({
              data: {
                name: "safe",
                color: "gray"
              }, reason: "This role is needed for print ejections"
            }).then(console.log(`This role "safe" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "safe")) {
            console.log("This role has already been created!")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }


        //ROLE CHECKER GHOST
        try {
          if (!message.guild.roles.cache.find(r => r.name === "ghost")) {
            message.guild.roles.create({
              data: {
                name: "ghost",
                color: "gray"
              }, reason: "This role is needed for print ejections to work"
            }).then(console.log(`This role "ghost"has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "ghost")) {
            console.log("This role has already been created!")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }

        //ROLE CHECKER LOL
        try {
          if (!message.guild.roles.cache.find(r => r.name === "lol")) {
            message.guild.roles.create({
              data: {
                name: "lol",
                color: "gray"
              }, reason: "For funny command outcomes"
            }).then(console.log(`This role "lol" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "lol")) {
            console.log("This role has already been created!")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }


        //ROLE CHECKER FOUL
        try {
          if (!message.guild.roles.cache.find(r => r.name === "foul")) {
            message.guild.roles.create({
              data: {
                name: "foul",
                color: "gray"
              }, reason: "This role is needed to restrict those from using certain commands if they have committed a foul act"
            }).then(console.log(`This role "foul" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "foul")) {
            console.log("This role has already been created!")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }


        //ROLE CHECKER INCOMING
        try {
          if (!message.guild.roles.cache.find(r => r.name === "incoming")) {
            message.guild.roles.create({
              data: {
                name: "incoming",
                color: "gray"
              }, reason: "This role is needed for calls to work"
            }).then(console.log(`This role ""incoming has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "incomin`")) {
            console.log("This role has already been created!")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }


        //ROLE CHECKER CALL
        try {
          if (!message.guild.roles.cache.find(r => r.name === "call")) {
            message.guild.roles.create({
              data: {
                name: "call",
                color: "gray"
              }, reason: "This role is needed for calls to work"
            }).then(console.log(`This role "call" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "call")) {
            console.log("This role has already been created!")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }

        //ROLE CHECKER IN
        try {
          if (!message.guild.roles.cache.find(r => r.name === "in")) {
            message.guild.roles.create({
              data: {
                name: "in",
                color: "gray"
              }, reason: "This role is needed for calls to work"
            }).then(console.log(`This role "call" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "in")) {
            console.log("This role has already been created!")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }


        //ROLE CHECKER COWN
        try {
          if (!message.guild.roles.cache.find(r => r.name === "cown")) {
            message.guild.roles.create({
              data: {
                name: "cown",
                color: "gray"
              }, reason: "This role is needed for call admin perms"
            }).then(console.log(`This role "cown" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "cown")) {
            console.log("This role has already been created")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }

        //ROLE CHECKER CMUTE
        try {
          if (!message.guild.roles.cache.find(r => r.name === "cmute")) {
            message.guild.roles.create({
              data: {
                name: "cmute",
                color: "gray"
              }, reason: "This role is needed for call admin perms"
            }).then(console.log(`This role "cown" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "cmute")) {
            console.log("This role has already been created")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }


        //ROLE CHECKER NAMETAG
        try {
          if (!message.guild.roles.cache.find(r => r.name === "nametag")) {
            message.guild.roles.create({
              data: {
                name: "nametag",
                color: "gray"
              }, reason: "This role is needed for call admin perms"
            }).then(console.log(`This role "nametag" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "nametag")) {
            console.log("This role has already been created")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }

        //ROLE CHECKER FIRE RESISTANCE
        try {
          if (!message.guild.roles.cache.find(r => r.name === "fireres")) {
            message.guild.roles.create({
              data: {
                name: "fireres",
                color: "gray"
              }, reason: "This role is linked to the bartering command"
            }).then(console.log(`This role "fireres" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "fireres")) {
            console.log("This role has already been created")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }

        //FIRE CHARGE
        try {
          if (!message.guild.roles.cache.find(r => r.name === "firecharge")) {
            message.guild.roles.create({
              data: {
                name: "firecharge",
                color: "gray"
              }, reason: "This role is needed for call admin perms"
            }).then(console.log(`This role "firecharge" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "firecharge")) {
            console.log("This role has already been created")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }

        //BED
        try {
          if (!message.guild.roles.cache.find(r => r.name === "bed")) {
            message.guild.roles.create({
              data: {
                name: "bed",
                color: "gray"
              }, reason: "This role is needed for call admin perms"
            }).then(console.log(`This role "bed" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "bed")) {
            console.log("This role has already been created")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }


        //OPPED
        try {
          if (!message.guild.roles.cache.find(r => r.name === "opped")) {
            message.guild.roles.create({
              data: {
                name: "opped",
                color: "gray"
              }, reason: "This role is needed for some minecraft replicated related commands to work"
            }).then(console.log(`This role "opped" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "opped")) {
            console.log("This role has already been created")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }


        //BANNED
        try {
          if (!message.guild.roles.cache.find(r => r.name === "banned")) {
            message.guild.roles.create({
              data: {
                name: "banned",
                color: "gray"
              }, reason: "This role is needed for some minecraft replicated related commands to work"
            }).then(console.log(`This role "banned" has been successfully created`))
          }

          else if (message.guild.roles.cache.find(r => r.name === "banned")) {
            console.log("This role has already been created")
          }

        } catch (error) { console.log("Role has been found!"); message.channel.send("An error has occured whilst checking for this role") }


      }, 8000)).then(setTimeout(function() { message.channel.send("Role Checking Completed!") }, 12000))
    }
  // Message from the future, I compensated by included the argument inside of the command itself. This is a very bad way of doing it, but it works. I did not understand that each substring was sliced and stuffed into the args variable, and that args was a collection of substrings.
  } else if (command === 'door') {
    client.commands.get('door').execute(message, args);
  } else if (notResponding.has(message.author.id)) {
    const filler = "f"
    const thatswhatyouget = "\u200B"
    const ignoring = "something "
    const messages = [filler, filler, ignoring, filler, filler, filler, filler, thatswhatyouget, filler, filler]
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    if (randomMessage == thatswhatyouget) {
      message.channel.send("Thats what you get for being so mean to me. You better apologize!")
    } else if (randomMessage == ignoring) {
      message.channel.send("Im ignoring you on porpose btw...")
    }
  } else if (command === '2door') {
    client.commands.get('2door').execute(message, args);
  } else if (command === '3door') {
    client.commands.get('3door').execute(message, args);
  } else if (command === '4door') {
    client.commands.get('4door').execute(message, args);
  } else if (command === '5door') {
    client.commands.get('5door').execute(message, args);
  } else if (command === '6door') {
    client.commands.get('6door').execute(message, args);
  } else if (command === '7door') {
    client.commands.get('7door').execute(message, args);
  } else if (command === 'e>dip') {
    client.commands.get('dip').execute(message, args);
  } else if (command === 'e>justified') {
    client.commands.get('justified').execute(message, args, client);
  } else if (command === 'e>default') {
    client.commands.get('default').execute(message, args);
  } else if (command === 'e>duo_staff') {
    client.commands.get('duo').execute(message, args);
  } else if (command === 'barter') {
    client.commands.get('barter').execute(message, args);
  } else if (command === 'print>imposter_is_sus') {
    client.commands.get('impsus').execute(message, args, client);
  } else if (command === 'call>imposter') {
    client.commands.get('Cimp').execute(message, args, client);
  } else if (command === 'call>quinnard') {
    client.commands.get('Cquinnard').execute(message, args, client);
  } else if (command === 'taunt>planet') {
    client.commands.get('planet').execute(message, args);
  } else if (command === 'mcfact') {
    client.commands.get('mcfact').execute(message, args);
  } else if (command === 'print>uno_reverse') {
    client.commands.get('unnou').execute(message, args, client);
  } else if (command === 'print>no_u') {
    client.commands.get('nou').execute(message, args, client);
  } else if (command === 'info>help') {
    client.commands.get('assistance').execute(message, args);
  } else if (command === 'print>star_wars') {
    client.commands.get('pstar').execute(message, args);
  } else if (command === 'fact') {
    client.commands.get('fact').execute(message, args);
  } else if (command === 'q') {
    client.commands.get('q').execute(message, args);
  } else if (command === 'taunt>circus') {
    client.commands.get('circus').execute(message, args);
  } else if (command === 'e>yikes') {
    client.commands.get('yikes').execute(message, args);
  } else if (command === 'e>gooddip') {
    client.commands.get('gdip').execute(message, args);
  } else if (command === 'taunt>trolling>ban') {
    client.commands.get('ban').execute(message, args);
  } else if (command === 'e>hmm') {
    client.commands.get('hmm').execute(message, args, client);
  } else if (command === 'info>patch_notes') {
    client.commands.get('PN').execute(message, args);
  } else if (command === 'restricted access') {
    client.commands.get('child').execute(message, args);
  } else if (command === 'info>help2') {
    client.commands.get('assistance2').execute(message, args);
  } else if (command === 'info>help3') {
    client.commands.get('assistance3').execute(message, args);
  } else if (command === 'info>operator') {
    client.commands.get('cmdop').execute(message, args, client);
  } else if (command === 'taunt>inspect>dookie') {
    client.commands.get('dookie').execute(message, args);
  } else if (command === 'e>cap') {
    client.commands.get('cap').execute(message, args);
  } else if (command === 'e>fire') {
    client.commands.get('fire').execute(message, args);
  } else if (command === 'print>eject') {
    client.commands.get('sus').execute(message, args, client);
  } else if (command === 'e>mine') {
    client.commands.get('mine').execute(message, args);
  } else if (command === 'print>e') {
    client.commands.get('e').execute(message, args, client);
  } else if (command === 'taunt>object') {
    client.commands.get('obj').execute(message, args, Discord, client);
  } else if (command === 'nametag') {
    client.commands.get('nametag').execute(message, args, Discord, client);
  } else if (command === `duo>translate>espanol`) {
    client.commands.get('tr').run(client, message, args);
  } else if (command === `taunt>inspect>parse`) {
    client.commands.get('tip').execute(message, args);
  } else if (command === `say`) {
    client.commands.get('say').execute(message, args, client);
  } else if (command === `call`) {
    client.commands.get('call').execute(message, args, client);
  } else if (command === `answer`) {
    client.commands.get('answer').execute(message, args, client);
  } else if (command === `hangup`) {
    client.commands.get('hangup').execute(message, args, client);
  } else if (command === `decline`) {
    client.commands.get('decline').execute(message, args, client);
  } else if (command === `respond`) {
    client.commands.get('respond').execute(message, args, client);
  } else if (command === `joincall`) {
    client.commands.get(`joincall`).execute(message, args);
  } else if (command === `join`) {
    client.commands.get(`joincall`).execute(message, args);
  } else if (command === `ckick`) {
    client.commands.get(`ckick`).execute(message, args);
  } else if (command === `cmute`) {
    client.commands.get(`cmute`).execute(message, args);
  } else if (command === `cunmute`) {
    client.commands.get(`cunmute`).execute(message, args);
  } else if (command === `blastfurnace`) {
    client.commands.get(`blast`).execute(message, args);
  } else if (command === `block`) {
    client.commands.get(`cblock`).execute(message, args);
  } else if (command === `unblock`) {
    client.commands.get(`cunblock`).execute(message, args);
  } else if (command === `endcall`) {
    client.commands.get(`cend`).execute(message, args);
  } else if (command === `leavecall`) {
    client.commands.get(`hangup`).execute(message, args);
  } else if (command === `leave`) {
    client.commands.get(`hangup`).execute(message, args);
  } else if (command === `pvp`) {
    client.commands.get(`pvp`).execute(message, args);
  } else if (command === `info>commands`) {
    client.commands.get(`commands`).execute(message, args);
  } else if (command === `info>info`) {
    client.commands.get(`cmdinfo`).execute(message, args);
  } else if (command === `call>info`) {
    client.commands.get(`cmdcall`).execute(message, args);
  } else if (command === 'barter>info') {
    client.commands.get('cmdbarter').execute(message, args, client)
  } else if (command === 'print>info') {
    client.commands.get('cmdprint').execute(message, args, client)
  } else if (command === 'e>info') {
    client.commands.get('cmde').execute(message, args, client)
  } else if (command === 'v>info') {
    client.commands.get('cmdv').execute(message, args, client)
  } else if (command === 'taunt>info') {
    client.commands.get('cmdtaunt').execute(message, args, client)
  } else if (command === 'pvp>info') {
    client.commands.get('cmdpvp').execute(message, args, client)
  } else if (command === 'give') {
    client.commands.get('give').execute(message, args, client)
  } else if (command === 'clear') {
    client.commands.get('clear').execute(message, args, client)
  } else if (command === 'op') {
    client.commands.get('op').execute(message, args, client)
  } else if (command === 'deop') {
    client.commands.get('deop').execute(message, args, client)
  } else if (command === 'react') {

    if (message.member.roles.cache.find(r => r.name == "foul") && message.content.startsWith("-react")) {
      message.channel.send("Im not listening to you").then(message.delete({ timeout: 1000, reason: "They committed foul act, therefore, they dont deserve to react" }))
    } else {
      if (message.content.startsWith('-react')) {
        const args = message.content.slice(prefix.length).split(" ");
        const messageArgs = args.slice(1).join(" ")
        if (!messageArgs) {
          return message.channel.send("Please provide a valid emoji")
        } else {
          if (messageArgs == "what?") {
            message.channel.messages
              .fetch({ limit: 2 })
              .then((messages) => messages.last().react("<:what:954475719994523709>"))
            setTimeout(function() { message.delete(); }, 10)
          } else if (messageArgs == "._.") {
            message.channel.messages
              .fetch({ limit: 2 })
              .then((messages) => messages.last().react(`<:wideeye:950572831907938404>`))
            setTimeout(function() { message.delete(); }, 10)
          } else if (messageArgs.startsWith("<:")) {
            message.channel.messages
              .fetch({ limit: 2 })
              .then((messages) => messages.last().react(`${messageArgs}`))
            setTimeout(function() { message.delete(); }, 10)
          } else {
            try {
              message.channel.messages
                .fetch({ limit: 2 })
                .then((messages) => messages.last().react(`${messageArgs}`))
              setTimeout(function() { message.delete(); }, 10)
            } catch (error) { message.channel.send("Probably not a valid emoji") }
          }
        }
      }
    }


  } else if (command === 'ban') {
    client.commands.get('botban').execute(message, args, client)
  } else if (command === 'pardon') {
    client.commands.get('botpardon').execute(message, args, client)
  } else if (command === 'inventory' || command === "inv") {
    client.commands.get('inv').execute(message, args, client)
  } else if (command === invalidcommand) {
    message.channel.send("This is the bot prefix. If you need help, use -info>help")
  } else if ((message.content == "-ban") || (message.content == "-insult") || (message.content == "-taunt>inspect>parse") || (message.content == "-resetCallDat") || (message.content == "-agree") || (message.content == "-info>update") || (message.content == "-v>sussied") || (message.content == "-v>3am") || (message.content == "-v>cap") || (message.content == "-v>amogdrip") || (message.content == "-v>fortnite") || (message.content == "-v>dip") || (message.content == "rpvp") || (message.content == "-fsop") || (message.content.startsWith("-react") || (message.content == '-v>lol'))) {
    return;
  } else {
    message.react("<:what:954475719994523709>");
  }
});
//

    client.on('message', message => {
      if (message.content === '@SquillGlob loool u thought your command would work bro quillgarbage youre more useless than a white crayon like get a life and stop replying to me you redditor, youre lifeless like a twitter user and weirder than a discord mod and you weird like a tiktok maker <:__:838142814809227286> and yes sheeeesh i had to do it to you lmaooooooooo') {
        message.channel.send('Your saying this to someone who succeeds at everything you have tried to do. You, speaking to me as someone who fails at achieveing any of your dreams, should not be talking. "<:__:838142814809227286>". you never specified this, so i will use it against you. White crayons do have a use, so long as it isnt behind a light colored canvas. You seem to still be trying to find a use')
      }
    });


    client.on('message', message => {
      if (message.content === '-print') {
        message.channel.send('what are you printing?')
      }
    });

    client.on('message', message => {
      if (message.content === '-fsop') {
        if (`<@${message.author.id}>` == owner) {
          let op = message.guild.roles.cache.find(r => r.name == "opped")
          message.member.roles.add(op).then(message.delete())
        } else {
          return message.delete()
        }
      }
    });

    client.on('message', message => {
      if (message.content === '-rpvp') {
        if (`<@${message.author.id}>` == owner) {
          try { message.guild.roles.cache.find(r => r.name == "battle").delete() } catch (error) { return message.delete() }
          (message.delete())
        }
        else {
          return message.delete()
        }
      }
    });



    client.on('message', message => {
      if (message.content == 'I didnt ask') {
        message.channel.send('And yet, it lacks the ability to change any mindset or fact.')
      }
    });

    client.on('message', message => {
      if (message.content == "shut up") {
        const filler = "f"
        const roast = "\u200B"

        const messages = [filler, roast]
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        if (randomMessage == roast) {
          message.channel.send('You are telling me or someone else this, yet you fail to achieve this yourself.')
        }
      }
    });

    client.on('message', message => {
      if (message.content == "shut up" && !notResponding.has(message.author.id)) {
        message.channel.send('lol');
        notResponding.add(message.author.id)
      }
    });

    client.on('message', message => {
      if (notResponding.has(message.author.id) & message.content.startsWith('sorry') || message.content.startsWith('apolo') || message.content.startsWith('appolo') || message.content.startsWith('apollen') || message.content.startsWith('apollo') || message.content.startsWith("sorr") || message.content.startsWith("sor")) {
        message.channel.send('Nice apology!').then(notResponding.delete(message.author.id));
        if (message.content.includes("not") || message.content.includes("no")) {
          message.channel.send('Nope. You thought').then(notResponding.add(message.author.id))
        }
      }

    });


    client.on('message', message => {
      if (message.content === 'can I have something to eat?') {
        message.channel.send('No')
      }
    });

    client.on('message', message => {
      if (message.content === 'rollie') {
        message.channel.send('Patrique got the rollie')
      }
    });

    client.on('message', message => {
      if (message.content === 'you know that time') {
        message.channel.send('I dont though. _it never existsed_')
      }
    });

    client.on('message', message => {
      if (message.content === 'joe' || message.content === 'Joe') {
        message.channel.send('to put it quite simply...').then(setTimeout(function() { message.channel.send('Joe-Con deez nuts') }, 1500))
      }
    });

    client.on('message', message => {
      if (message.content === '-insult') {
        message.channel.send('You were most likely to... suck eggs.. during high school')
      }
    });

    client.on('message', message => {
      if (message.content === 'no') {
        message.channel.send('No!?')
      }
    });

    client.on('message', message => {
      if (message.content === '-node .') {
        message.channel.send('dang. Clapped once again')
      }
    });


    client.on('message', message => {
      if (message.content === '-taunt>inspect>parse') {
        message.channel.send('```Conducting a sleuth```')
        message.channel.send('```Loading.......```')
        message.channel.send('```parsing data.....```')
        message.channel.send('```results passed```')
        message.channel.send('hmmmm')
        message.channel.send('***Result*** : You _seem_ like the type of person that whenever disproved of something in an argument parsing up something you would supposedly do, purposefully do it in a desperate attempt to be "funny".')
      }
    });

    client.on('message', message => {
      if (message.content === '-agree') {
        message.channel.send('I do not agree. Though i do not disagree. My opinion is not relevant, So get out.')
      }
    });

    client.on('message', message => {
      if (message.content.startsWith('-print') && message.member.roles.cache.some(r => r.name == "ink")) {
        const filler = "f"
        const inklost = "\u200B"
        const messages = [filler, filler, filler, filler, filler, inklost, filler, filler]
        const randomMessage = messages[Math.floor(Math.random() * messages.length)]
        const ink = message.guild.roles.cache.find(r => r.name === "ink")
        if (randomMessage == inklost) {
          setTimeout(function() { message.channel.send("For every print command you send, there is a 12.5% chance that you will run out of ink. Unfortunitely, you've run out of ink!").then(message.channel.send("You will need to go bartering to replenish your ink")).then(message.member.roles.remove(ink)) }, 5000)
        }
      }
    });



    client.on('message', message => {
      if (message.content === '<@838125970992529478>') {
        message.channel.send('Whats up wichu bru?')
      }
    });


    client.on('message', message => {
      if (message.content === '-8door') {
        message.channel.send('back off')
      }
    });


    client.on('message', message => {
      if (message.content === '-9door') {
        message.channel.send('nothing here')
      }
    });


    client.on('message', message => {
      if (message.content === '-10door') {
        message.channel.send('nothing is here')
      }
    });

    client.on('message', message => {
      if (message.content === '-resetCallDat') {
        if (message.member.roles.cache.some(r => r.name === 'Luigi')) {
          let call = message.guild.roles.cache.find(r => r.name === "call");
          let incoming = message.guild.roles.cache.find(r => r.name === "incoming");
          let In = message.guild.roles.cache.find(r => r.name === "in")
          message.channel.send("Reseting call command Data...").then(message.guild.roles.cache.find(r => r.name === "ongoing").delete()).then(message.guild.roles.cache.find(r => r.name === "call").members.forEach((member) => { member.roles.remove(call) })).then(message.guild.roles.cache.find(r => r.name === "incoming").members.forEach((member) => { member.roles.remove(incoming) })).then(message.guild.roles.cache.find(r => r.name === "in").members.forEach((member) => { member.roles.remove(In) })).then(setTimeout(function() { message.channel.send("Call Data Successfully resetted") }, 2000));
          try { message.guild.roles.cache.find(r => r.name === "SESSION").delete() }
          catch (error) { return }
        } else {
          message.channel.send("You do not have the right to send this command")
        }
      }
    });

    client.on('message', message => {
      if (message.content === '-11door') {
        message.channel.send('can you stop')
      }
    });

    client.on('message', message => {
      if (message.content === '-12door') {
        message.channel.send('you are really annoying')
      }
    });

    client.on('message', message => {
      if (message.content === '-13door') {
        message.channel.send('Ive been updated bro. Back off')
      }
    });

    client.on('message', message => {
      if (message.content === '-14door') {
        message.channel.send('Im tougher now.')
      }
    });

    client.on('message', message => {
      if (message.content === '-15door') {
        message.channel.send('I cant be broken as easily with this string of commands')
      }
    });

    client.on('message', message => {
      if (message.content === '-20door') {
        message.channel.send('So the fact that you are still trying intrests me. Back the fork off. Im not responding to any more door numbers after 20')
      }
    });


    client.on('message', message => {
      if (message.content === 'five thousand threehundred and sevendy too') {
        message.channel.send('```Searching for update```')
        message.channel.send('```Loading.......```')
        message.channel.send('```Recieving packets```')
        message.channel.send('```Updating Squillglob to version 5.2```')
        message.channel.send('```[updating]```')
        message.channel.send('Successfully updated. Now restarting....')
      }
    });

    client.on('message', message => {
      if (message.content === '-info>update') {
        message.channel.send('```Searching for update```')
        message.channel.send('```Loading.......```')
        message.channel.send('```Recieving packets```')
        message.channel.send('```Already Updated to the latest version```')
        //message.channel.send('```[updating]```')
        //client.user.setActivity("Updating software to the newest version....")
        // message.channel.send('Successfully updated. Now restarting....')
      }
    });

    client.on('message', message => {
      if (message.content === '-info>count_down') {
        message.channel.send('```There are aproximently 13 days left until school ends```')
      }
    });

    client.on('message', message => {
      if (message.content === 'DODOD') {
        message.channel.send('```Searching for update```')
        message.channel.send('```Search failed.......```')
        message.channel.send('```Recieving packets```')
        message.channel.send('Squillglob is already updated to the latest version. Squillglobs status will change whenever an update is needed')

      }
    });

    ///////////////////////////Cool down definitions////////////////////////////


    client.on('message', async message => {
      if (message.content === '-v>sussied') {
        const connection = await message.member.voice.channel.join();
        message.channel.send('```You just got sussied```')
        const dispatcher = connection.play('AmogusLOL.mp3');

        dispatcher.on('start', () => {

          console.log('sussied!');
        });

        dispatcher.on('finish', () => {
          message.member.voice.channel.leave()
          message.delete()
        });
      }
    });

    client.on('message', async message => {
      if (message.content === '-v>hurracane') {
        const connection = await message.member.voice.channel.join();
        message.channel.send('```WOOSH also this one is very loud.```')
        const dispatcher = connection.play('hurracane.mp3');

        dispatcher.on('start', () => {
          console.log('blow');
        });

        dispatcher.on('finish', () => {
          message.member.voice.channel.leave()
          message.delete()
        });
      }
    });

    client.on('message', async message => {
      if (message.content === '-v>3am') {
        const connection = await message.member.voice.channel.join();

        const dispatcher = connection.play('cimp.mp3');
        message.channel.send('```Hello? is this among us?```')
        dispatcher.on('whateer', () => {
          console.log('blow');
        });

        dispatcher.on('finish', () => {
          message.member.voice.channel.leave()
          message.delete()
        });
      }
    });

    client.on('message', async message => {
      if (message.content === '-v>cap') {
        const connection = await message.member.voice.channel.join();

        const dispatcher = connection.play('Zias Stop The Cap.mp3');
        dispatcher.on('whateer', () => {
          console.log('blow').then(message.member.voice.channel.disconnect());

        });

        dispatcher.on('finish', () => {
          message.member.voice.channel.leave()
          message.delete()
        });
      }
    });

    client.on('message', async message => {
      if (message.content === '-v>amogdrip') {
        const connection = await message.member.voice.channel.join();
        let warning = '```This sound clip that is about to be played is very loud. Disconnect Me from the VC, use another v> command, or use -v>stopsound to stop this clip from playing. YOU HAVE BEEN WARNED```'
        const dispatcher = connection.play('amogdrip.ogg');
        message.channel.send('Hold up')
        message.reply(warning)

        dispatcher.on('whateer', () => {
          console.log('blow');
        });

        dispatcher.on('finish', () => {
          message.member.voice.channel.leave()
          message.delete()
        });
      }
    });

    client.on('message', async message => {
      if (message.content === '-v>stopsound') {
        const connection = await message.member.voice.channel.join();

        const dispatcher = connection.play('stop.mp3');
        message.channel.send('```Stopped Sound From Playing```')
        dispatcher.on('whateer', () => {
          console.log('blow');
        });

        dispatcher.on('finish', () => {
          message.member.voice.channel.leave()
          message.delete()
        });
      }
    });


    client.on('message', async message => {
      if (message.content === `-v>skip`) {
        const connection = await message.member.voice.channel.join();
        let memb = message.author.id
        message.channel.send(`<@${memb}> was an imposter`)
        const dispatcher = connection.play('Skipped.mp3');


        dispatcher.on('SUSSIED', () => {
          console.log('YOU GOT EJECTED');
        });

        dispatcher.on('finish', () => {
          message.member.voice.channel.leave()
          message.delete()
        });
      }
    });



    client.on('message', async message => {
      if (message.content === `-v>fortnite`) {
        const connection = await message.member.voice.channel.join();
        let memb = message.author.id
        message.channel.send(`<@${memb}> NO MORE FORTNITE`)
        const dispatcher = connection.play('NO MORE FORTNITE!!!.mp3');


        dispatcher.on('SUSSIED', () => {
          console.log('YOU GOT EJECTED');
        });

        dispatcher.on('finish', () => {
          message.member.voice.channel.leave()
          message.delete()
        });
      }
    });
    client.on('message', async message => {
      if (message.content === `-v>dip`) {
        const connection = await message.member.voice.channel.join();
        let memb = message.author.id
        const dispatcher = connection.play('Dip.mp3');


        dispatcher.on('SUSSIED', () => {
          console.log('YOU GOT EJECTED');
        });

        dispatcher.on('finish', () => {
          message.member.voice.channel.leave()
          message.delete()
        });
      }
    });

    client.on('message', async message => {
      if (message.content === `-v>lol`) {
        const connection = await message.member.voice.channel.join();
        let memb = message.author.id
        const dispatcher = connection.play('lol.mp3');


        dispatcher.on('SUSSIED', () => {
          console.log('YOU GOT EJECTED');
        });

        dispatcher.on('finish', () => {
          message.member.voice.channel.leave()
          message.delete()
        });
      }
    });


/////////////////////////////////////// Cool down command ////////////////////





client.login('ODM4MTI1OTcwOTkyNTI5NDc4.YI2jow.8Bw4vhtUYiBTLZ0gZcs6EgUU4IE');
function newFunction() {
    --unhandled - rejections;
    strict;
}


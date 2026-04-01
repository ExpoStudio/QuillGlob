const talkedRecently = new Set()
const battlingRN = new Set()
module.exports = {
  name: 'pvp',
  description: "this is a ping command!",
  execute(message, args, client) {

    const targ = message.mentions.members.first()
    const self = message.member
    const pvptool = args.slice(1, 32).join(" ")
    const slain = "was slain by"
    const slainusing = "using"
    const fallD = "was doomed to fall by"
    const blown = "was blown up by"
    const threwladder = "walked into a cactus whilst trying to escape"
    const impale = "was impaled on a stalagmite whilst fighting"
    const anvil = "was squashed by a falling anvil whilst fighting"
    const deathMessages = [fallD, slain, blown, slain, anvil, slain, threwladder, slain, impale, slain]
    const randomdeath = deathMessages[Math.floor(Math.random() * deathMessages.length)]
    console.log(randomdeath)
    console.log(self.user.tag)

    if (talkedRecently.has(message.author.id)) {
      message.channel.send("Will you calm down gosh dang it! (1:00)")
    } else if (message.guild.roles.cache.find(r => r.name == "battle")) {
      message.channel.send("You cannot use this command; a battle between 2 people is already happening")
    } else if (battlingRN.has(message.author.id)) {
      return message.channel.send("You are already fighting someone");
    } else if (self.roles.cache.some(r => r.name == "ghost")) {
      return message.channel.send("Bruh ***YOU***  arent even alive!");
    } else {
      if (!targ) {
        message.channel.send("Ping the person you want to fight. The command arguments go -pvp <@person> <weapon / name>, ***OR***  -pvp <@person> <fire>. Please dont be dumb and include the angle brackets ")
      } else if (targ == undefined) {
        message.channel.send("Ping the person you want to fight.")
      } else if (targ.roles.cache.some(r => r.name == "ghost")) {
        return message.channel.send("This player is not alive!");
      } else if (targ == self) {
        return message.channel.send("-_-");
      } else if (!pvptool) {
        message.channel.send(`You have begun fighting ${targ}`)
        message.guild.roles.create({
          data: {
            name: "battle",
            color: 'red'
          },
          reason: "this role has been created to prevent other from battles from happening while one is already going on"
        })
        battlingRN.add(message.author.id)

        let succeed = "succeed"
        let folded = "folded"
        let chance = [folded, succeed, folded, succeed, folded]
        let rng = chance[Math.floor(Math.random() * chance.length)]
        console.log(rng)

        if (rng == succeed) {
          setTimeout(function() {
            message.channel.send(`${targ.user.tag} ${randomdeath} ${self.user}`)
          }, 6000)
          setTimeout(function() {
            message.channel.send(`***You disclosed and exposed 'em***. You folded up ${targ.user.tag}' in a furious 1v1! All thier items have been dropped and now belong to you`)
          }, 7000)
          //ITEM DROPPED NAMETAG
          setTimeout(function() {
            try {
              if (targ.roles.cache.some(r => r.name == "nametag")) {
                let nametag = message.guild.roles.cache.find(r => r.name == "nametag")
                targ.roles.remove(nametag).then(self.roles.add(nametag))
                message.channel.send("Nametag acquired!")
              }
            } catch (error) { console.log("Target did not drop a nametag") }
          }, 7500);
          //ITEM DROPPED FIRECHARGE
          setTimeout(function() {
            try {
              if (targ.roles.cache.some(r => r.name == "firecharge")) {
                let firecharge = message.guild.roles.cache.find(r => r.name == "firecharge")
                targ.roles.remove(firecharge).then(self.roles.add(firecharge))
                message.channel.send("Fire Charge acquired!")
              }
            } catch (error) { console.log("Target did not drop a fire charge") }
          }, 8000);
          //Fire Resistance
          setTimeout(function() {
            try {
              if (targ.roles.cache.some(r => r.name == "fireres")) {
                let fireres = message.guild.roles.cache.find(r => r.name == "fireres")
                targ.roles.remove(fireres).then(self.roles.add(fireres))
                message.channel.send("Potion of Fire Resistance acquired!")
              }
            } catch (error) { console.log("Target did not drop a potion of fire resistance") }
          }, 8500)
          //ITEM DROPPED INK
          setTimeout(function() {
            try {
              if (targ.roles.cache.some(r => r.name == "ink")) {
                let ink = message.guild.roles.cache.find(r => r.name == "ink")
                targ.roles.remove(ink).then(self.roles.add(ink))
                message.channel.send("Ink Sac acquired!")
              }
            } catch (error) { console.log("Target did not drop an Ink Sac") }
          }, 9000)
          //ITEM DROPPED GOLD (BROKE)
          setTimeout(function() {
            try {
              if (!targ.roles.cache.some(r => r.name == "broke")) {
                let broke = message.guild.roles.cache.find(r => r.name == "broke")
                targ.roles.add(broke).then(self.roles.remove(broke))
                message.channel.send("Gold acquired!")
              }
            } catch (error) { console.log("Target was already broke") }
          }, 8200);
          //REMOVE battLE
          setTimeout(function() {
            try {
              battlingRN.delete(message.author.id)
              message.guild.roles.cache.find(r => r.name == "battle").delete()

              message.channel.send("Other battles can now be initiated")
            } catch (error) { console.log("ALready removed (somehow)") }
          }, 8200);

          //ITEM DROPPED BED
          setTimeout(function() {
            try {
              if (targ.roles.cache.some(r => r.name == "bed")) {
                let bed = message.guild.roles.cache.find(r => r.name == "bed")
                  (self.roles.add(bed))
                message.channel.send("Bed acquired!")
              }
            } catch (error) { console.log("Target did not drop a bed") }
          }, 8200);

          //Add Ghost and bed and things
          setTimeout(function() {
            try {
              const bed = message.guild.roles.cache.find(r => r.name == "bed")
              const ghost = message.guild.roles.cache.find(r => r.name == "ghost")
              if (targ.roles.cache.some(r => r.name == "bed")) {
                message.channel.send(`${targ.user.tag} was able to prevent becoming a ghost by respawning since they had a bed. Unfortunitely, their home bed was missing or obstructed during battle.`)
                targ.roles.remove(bed)
              } else {
                targ.roles.add(ghost)
                message.channel.send(`${targ} has become a ghost`)
              }
            } catch (error) { console.log("ALready removed (somehow)") }
          }, 8200);


        } else if (rng == folded) {
          setTimeout(function() {
            message.channel.send(`${self.user} ${randomdeath} ${targ.user.tag}`)
          }, 6000)
          setTimeout(function() {
            message.channel.send(`***You were all up in the mix, yet whipped up in the batter***. You were folded up by ${targ.user.tag}' in a furious 1v1! So you know all your precious belongings? Well you've just lost them all`)
          }, 7000)
          //ITEM DROPPED NAMETAG
          setTimeout(function() {
            try {
              if (self.roles.cache.some(r => r.name == "nametag")) {
                let nametag = message.guild.roles.cache.find(r => r.name == "nametag")
                self.roles.remove(nametag).then(targ.roles.add(nametag))
                message.channel.send("Nametag dropped!")
              }
            } catch (error) { console.log("You did not drop a nametag") }
          }, 7500);
          //ITEM DROPPED FIRECHARGE
          setTimeout(function() {
            try {
              if (self.roles.cache.some(r => r.name == "firecharge")) {
                let firecharge = message.guild.roles.cache.find(r => r.name == "firecharge")
                self.roles.remove(firecharge).then(targ.roles.add(firecharge))
                message.channel.send("Fire Charge dropped!")
              }
            } catch (error) { console.log("You did not drop a fire charge") }
          }, 8000);
          //Fire Resistance
          setTimeout(function() {
            try {
              if (self.roles.cache.some(r => r.name == "fireres")) {
                let fireres = message.guild.roles.cache.find(r => r.name == "fireres")
                self.roles.remove(fireres).then(targ.roles.add(fireres))
                message.channel.send("Potion of Fire Resistance dropped!")
              }
            } catch (error) { console.log("You did not drop a potion of fire resistance") }
          }, 8500)
          //ITEM DROPPED INK
          setTimeout(function() {
            try {
              if (self.roles.cache.some(r => r.name == "ink")) {
                let ink = message.guild.roles.cache.find(r => r.name == "ink")
                self.roles.remove(ink).then(targ.roles.add(ink))
                message.channel.send("Ink Sac dropped!")
              }
            } catch (error) { console.log("You did not drop an Ink Sac") }
          }, 9000)
          //ITEM DROPPED GOLD (BROKE)
          setTimeout(function() {
            try {
              if (!self.roles.cache.some(r => r.name == "broke")) {
                let broke = message.guild.roles.cache.find(r => r.name == "broke")
                self.roles.add(broke).then(targ.roles.remove(broke))
                message.channel.send("Gold lost!")
              }
            } catch (error) { console.log("You were already broke") }
          }, 8200);
          //REMOVE battLE
          setTimeout(function() {
            try {
              battlingRN.delete(message.author.id)
              message.guild.roles.cache.find(r => r.name == "battle").delete()

              message.channel.send("Other battles can now be initiated")
            } catch (error) { console.log("ALready removed (somehow)") }
          }, 8200);
          //ITEM DROPPED BED
          setTimeout(function() {
            try {
              if (self.roles.cache.some(r => r.name == "bed")) {
                let bed = message.guild.roles.cache.find(r => r.name == "bed")
                targ.roles.add(bed)
                message.channel.send("Bed dropped!")
              }
            } catch (error) { console.log("You did not drop a bed") }
          }, 8300);

          //Add Ghost and bed and things
          setTimeout(function() {
            try {
              const bed = message.guild.roles.cache.find(r => r.name == "bed")
              const ghost = message.guild.roles.cache.find(r => r.name == "ghost")
              if (self.roles.cache.some(r => r.name == "bed")) {
                message.channel.send(`${self} was able to prevent becoming a ghost by respawning at the bed they had. Unfortunitely, their home bed was missing or obstructed during battle.`)
                self.roles.remove(bed)
              } else {
                self.roles.add(ghost)
                message.channel.send(`${self} has become a ghost`)
              }
            } catch (error) { console.log("ALready removed (somehow)") }
          }, 8300);



        }





      } else if (targ && pvptool == "fire") {
        if (!self.roles.cache.some(r => r.name == "firecharge")) {
          message.channel.send("You cant do this; you dont have any firecharges")
        } else {
          if (self.roles.cache.some(r => r.name == "firecharge")) {
            let firecharge = message.guild.roles.cache.find(r => r.name == "firecharge")
            self.roles.remove(firecharge)
            message.guild.roles.create({
              data: {
                name: "battle",
                color: 'red'
              },
              reason: "this role has been created to prevent other from battles from happening while one is already going on"
            })
            battlingRN.add(message.author.id)
            if (!targ.roles.cache.some(r => r.name == "fireres")) {
              message.channel.send(`You are now fighting ${targ}`)
              setTimeout(function() {
                message.channel.send("for this, you fought with fire...")
              }, 2000)
              setTimeout(function() {
                message.channel.send(`${targ.user.tag} burned to a crisp whilst fighting ${self.user}`)
              }, 7500)
              setTimeout(function() {
                message.channel.send(`***You mixed up***  ${targ.user.tag} in a furious 1v1. All of their items were burned in the fire!`)
              }, 8000)
              setTimeout(function() {
                try {
                  if (targ.roles.cache.some(r => r.name == "nametag")) {
                    let nametag = message.guild.roles.cache.find(r => r.name == "nametag")
                    targ.roles.remove(nametag)
                    message.channel.send("Nametag lost!")
                  }
                } catch (error) { console.log("Target did not drop a nametag") }
              }, 8000);
              //ITEM DROPPED FIRECHARGE
              setTimeout(function() {
                try {
                  if (targ.roles.cache.some(r => r.name == "firecharge")) {
                    let firecharge = message.guild.roles.cache.find(r => r.name == "firecharge")
                    targ.roles.remove(firecharge)
                    message.channel.send("Fire Charge lost!")
                  }
                } catch (error) { console.log("Target did not drop a fire charge") }
              }, 8000);
              //Fire Resistance
              setTimeout(function() {
                try {
                  if (targ.roles.cache.some(r => r.name == "fireres")) {
                    let fireres = message.guild.roles.cache.find(r => r.name == "fireres")
                    targ.roles.remove(fireres)
                    message.channel.send("Potion of Fire Resistance lost!")
                  }
                } catch (error) { console.log("Target did not drop a potion of fire resistance") }
              }, 8500)
              //ITEM DROPPED INK
              setTimeout(function() {
                try {
                  if (targ.roles.cache.some(r => r.name == "ink")) {
                    let ink = message.guild.roles.cache.find(r => r.name == "ink")
                    targ.roles.remove(ink)
                    message.channel.send("Ink Sac lost!")
                  }
                } catch (error) { console.log("Target did not drop an Ink Sac") }
              }, 9000)
              //ITEM DROPPED GOLD (BROKE)
              setTimeout(function() {
                try {
                  if (!targ.roles.cache.some(r => r.name == "broke")) {
                    let broke = message.guild.roles.cache.find(r => r.name == "broke")
                    targ.roles.add(broke)
                    message.channel.send("Gold lost!")
                  }
                } catch (error) { console.log("Target was already broke") }
              }, 8200);
              //REMOVE battLE
              setTimeout(function() {
                try {
                  battlingRN.delete(message.author.id)
                  message.guild.roles.cache.find(r => r.name == "battle").delete()

                  message.channel.send("Other battles can now be initiated")
                } catch (error) { console.log("ALready removed (somehow)") }
              }, 8200);
              //ITEM DROPPED BED
              setTimeout(function() {
                try {
                  if (targ.roles.cache.some(r => r.name == "bed")) {
                    message.channel.send("Bed lost!")
                  }
                } catch (error) { console.log("Target did not drop a bed") }
              }, 8300);

              //Add Ghost and bed and things
              setTimeout(function() {
                try {
                  const bed = message.guild.roles.cache.find(r => r.name == "bed")
                  const ghost = message.guild.roles.cache.find(r => r.name == "ghost")
                  if (targ.roles.cache.some(r => r.name == "bed")) {
                    message.channel.send(`${targ.user} was able to prevent becoming a ghost by respawning at the bed they had. Unfortunitely, their home bed was missing or obstructed during battle.`)
                    targ.roles.remove(bed)
                  } else {
                    targ.roles.add(ghost)
                    message.channel.send(`${targ.user} has become a ghost`)
                  }
                } catch (error) { console.log("ALready removed (somehow)") }
              }, 8300);


            } else {
              if (targ.roles.cache.some(r => r.name == "fireres"))
                message.guild.roles.create({
                  data: {
                    name: "battle",
                    color: 'red'
                  },
                  reason: "this role has been created to prevent other from battles from happening while one is already going on"
                })
              battlingRN.add(message.author.id)
              message.channel.send(`You are now fighting ${targ.user}`)
              setTimeout(function() {
                message.channel.send("for this, you fought with fire...")
              }, 2000)
              setTimeout(function() {
                message.channel.send(`${targ.user.tag} ${randomdeath} ${self.user}`)
              }, 6500)
              setTimeout(function() {
                message.channel.send("Quite like you to try and kill someone with fire when that someone has fire resistance <:what:954475719994523709> <:what:954475719994523709> <:what:954475719994523709> <:what:954475719994523709> <:what:954475719994523709>. Btw all your possessions are theirs now. ")
              }, 8000)
              //ITEM DROPPED NAMETAG
              setTimeout(function() {
                try {
                  if (self.roles.cache.some(r => r.name == "nametag")) {
                    let nametag = message.guild.roles.cache.find(r => r.name == "nametag")
                    self.roles.remove(nametag).then(targ.roles.add(nametag))
                    message.channel.send("Nametag dropped!")
                  }
                } catch (error) { console.log("You did not drop a nametag") }
              }, 8500);
              //ITEM DROPPED FIRECHARGE
              setTimeout(function() {
                try {
                  if (self.roles.cache.some(r => r.name == "firecharge")) {
                    let firecharge = message.guild.roles.cache.find(r => r.name == "firecharge")
                    self.roles.remove(firecharge).then(targ.roles.add(firecharge))
                    message.channel.send("Fire Charge dropped!")
                  }
                } catch (error) { console.log("You did not drop a fire charge") }
              }, 8600);
              //Fire Resistance
              setTimeout(function() {
                try {
                  if (self.roles.cache.some(r => r.name == "fireres")) {
                    let fireres = message.guild.roles.cache.find(r => r.name == "fireres")
                    self.roles.remove(fireres).then(targ.roles.add(fireres))
                    message.channel.send("Potion of Fire Resistance dropped!")
                  }
                } catch (error) { console.log("You did not drop a potion of fire resistance") }
              }, 8700)
              //ITEM DROPPED INK
              setTimeout(function() {
                try {
                  if (self.roles.cache.some(r => r.name == "ink")) {
                    let ink = message.guild.roles.cache.find(r => r.name == "ink")
                    self.roles.remove(ink).then(targ.roles.add(ink))
                    message.channel.send("Ink Sac dropped!")
                  }
                } catch (error) { console.log("You did not drop an Ink Sac") }
              }, 9000)
              //ITEM DROPPED GOLD (BROKE)
              setTimeout(function() {
                try {
                  if (!self.roles.cache.some(r => r.name == "broke")) {
                    let broke = message.guild.roles.cache.find(r => r.name == "broke")
                    self.roles.add(broke).then(targ.roles.remove(broke))
                    message.channel.send("Gold lost!")
                  }
                } catch (error) { console.log("You were already broke") }
              }, 8800);
              //REMOVE battLE
              setTimeout(function() {
                try {
                  battlingRN.delete(message.author.id)
                  message.guild.roles.cache.find(r => r.name == "battle").delete()

                  message.channel.send("Other battles can now be initiated")
                } catch (error) { console.log("ALready removed (somehow)") }
              }, 8900);
              //ITEM DROPPED BED
              setTimeout(function() {
                try {
                  if (self.roles.cache.some(r => r.name == "bed")) {
                    let bed = message.guild.roles.cache.find(r => r.name == "bed")
                    targ.roles.add(bed)
                    message.channel.send("Bed dropped!")
                  }
                } catch (error) { console.log("You did not drop a bed") }
              }, 8300);

              //Add Ghost and bed and things
              setTimeout(function() {
                try {
                  const bed = message.guild.roles.cache.find(r => r.name == "bed")
                  const ghost = message.guild.roles.cache.find(r => r.name == "ghost")
                  if (self.roles.cache.some(r => r.name == "bed")) {
                    message.channel.send(`${self} was able to prevent becoming a ghost by respawning at the bed they had. Unfortunitely, their home bed was missing or obstructed during battle.`)
                    self.roles.remove(bed)
                  } else {
                    self.roles.add(ghost)
                    message.channel.send(`${self} has become a ghost`)
                  }
                } catch (error) { console.log("ALready removed (somehow)") }
              }, 8500);



            }
          }
        }
      } else if (targ && pvptool !== "fire") {
        message.channel.send(`You have begun fighting ${targ}`)
        let succeed = "succeed"
        let folded = "folded"
        let chance = [folded, succeed, succeed, succeed, folded]
        let rng = chance[Math.floor(Math.random() * chance.length)]
        console.log(rng)
        message.guild.roles.create({
          data: {
            name: "battle",
            color: 'red'
          },
          reason: "this role has been created to prevent other from battles from happening while one is already going on"
        })
        battlingRN.add(message.author.id)

        if (rng == succeed) {
          setTimeout(function() {
            message.channel.send(`${targ.user.tag} ${randomdeath} ${self.user} ${slainusing} ***${pvptool}***`)
          }, 6000)
          setTimeout(function() {
            message.channel.send(`***You disclosed and exposed 'em***. You folded up ${targ.user.tag} in a furious 1v1 using your all mighty weapon, that being ***${pvptool}***_!_ All thier items have been dropped and now belong to you`)
          }, 7000)
          //ITEM DROPPED NAMETAG
          setTimeout(function() {
            try {
              if (targ.roles.cache.some(r => r.name == "nametag")) {
                let nametag = message.guild.roles.cache.find(r => r.name == "nametag")
                targ.roles.remove(nametag).then(self.roles.add(nametag))
                message.channel.send("Nametag acquired!")
              }
            } catch (error) { console.log("Target did not drop a nametag") }
          }, 7500);
          //ITEM DROPPED FIRECHARGE
          setTimeout(function() {
            try {
              if (targ.roles.cache.some(r => r.name == "firecharge")) {
                let firecharge = message.guild.roles.cache.find(r => r.name == "firecharge")
                targ.roles.remove(firecharge).then(self.roles.add(firecharge))
                message.channel.send("Fire Charge acquired!")
              }
            } catch (error) { console.log("Target did not drop a fire charge") }
          }, 8000);
          //Fire Resistance
          setTimeout(function() {
            try {
              if (targ.roles.cache.some(r => r.name == "fireres")) {
                let fireres = message.guild.roles.cache.find(r => r.name == "fireres")
                targ.roles.remove(fireres).then(self.roles.add(fireres))
                message.channel.send("Potion of Fire Resistance acquired!")
              }
            } catch (error) { console.log("Target did not drop a potion of fire resistance") }
          }, 8500)
          //ITEM DROPPED INK
          setTimeout(function() {
            try {
              if (targ.roles.cache.some(r => r.name == "ink")) {
                let ink = message.guild.roles.cache.find(r => r.name == "ink")
                targ.roles.remove(ink).then(self.roles.add(ink))
                message.channel.send("Ink Sac acquired!")
              }
            } catch (error) { console.log("Target did not drop an Ink Sac") }
          }, 9000)
          //ITEM DROPPED GOLD (BROKE)
          setTimeout(function() {
            try {
              if (!targ.roles.cache.some(r => r.name == "broke")) {
                let broke = message.guild.roles.cache.find(r => r.name == "broke")
                targ.roles.add(broke).then(self.roles.remove(broke))
                message.channel.send("Gold acquired!")
              }
            } catch (error) { console.log("Target was already broke") }
          }, 8200);
          //REMOVE battLE
          setTimeout(function() {
            try {
              battlingRN.delete(message.author.id)
              message.guild.roles.cache.find(r => r.name == "battle").delete()

              message.channel.send("Other battles can now be initiated")
            } catch (error) { console.log("ALready removed (somehow)") }
          }, 8200);
          //ITEM DROPPED BED
          setTimeout(function() {
            try {
              if (targ.roles.cache.some(r => r.name == "bed")) {
                let bed = message.guild.roles.cache.find(r => r.name == "bed")
                  (self.roles.add(bed))
                message.channel.send("Bed acquired!")
              }
            } catch (error) { console.log("Target did not drop a bed") }
          }, 8200);

          //Add Ghost and bed and things
          setTimeout(function() {
            try {
              const bed = message.guild.roles.cache.find(r => r.name == "bed")
              const ghost = message.guild.roles.cache.find(r => r.name == "ghost")
              if (targ.roles.cache.some(r => r.name == "bed")) {
                message.channel.send(`${targ} was able to prevent becoming a ghost by respawning at the bed they had. Unfortunitely, their home bed was missing or obstructed during battle.`)
                targ.roles.remove(bed)
              } else {
                targ.roles.add(ghost)
                message.channel.send(`${targ} has become a ghost`)
              }
            } catch (error) { console.log("ALready removed (somehow)") }
          }, 8200);


        } else if (rng == folded) {
          setTimeout(function() {
            message.channel.send(`${self.user} ${randomdeath} ${targ}`)
          }, 6000)
          setTimeout(function() {
            message.channel.send(`***You were all up in the mix, yet whipped up in the batter***. You were folded up by ${targ.user.tag} in a furious 1v1! So you know all your precious belongings? Well you've just lost them all`)
          }, 7000)
          //ITEM DROPPED NAMETAG
          setTimeout(function() {
            try {
              if (self.roles.cache.some(r => r.name == "nametag")) {
                let nametag = message.guild.roles.cache.find(r => r.name == "nametag")
                self.roles.remove(nametag).then(targ.roles.add(nametag))
                message.channel.send("Nametag dropped!")
              }
            } catch (error) { console.log("You did not drop a nametag") }
          }, 7500);
          //ITEM DROPPED FIRECHARGE
          setTimeout(function() {
            try {
              if (self.roles.cache.some(r => r.name == "firecharge")) {
                let firecharge = message.guild.roles.cache.find(r => r.name == "firecharge")
                self.roles.remove(firecharge).then(targ.roles.add(firecharge))
                message.channel.send("Fire Charge dropped!")
              }
            } catch (error) { console.log("You did not drop a fire charge") }
          }, 8000);
          //Fire Resistance
          setTimeout(function() {
            try {
              if (self.roles.cache.some(r => r.name == "fireres")) {
                let fireres = message.guild.roles.cache.find(r => r.name == "fireres")
                self.roles.remove(fireres).then(targ.roles.add(fireres))
                message.channel.send("Potion of Fire Resistance dropped!")
              }
            } catch (error) { console.log("You did not drop a potion of fire resistance") }
          }, 8500)
          //ITEM DROPPED INK
          setTimeout(function() {
            try {
              if (self.roles.cache.some(r => r.name == "ink")) {
                let ink = message.guild.roles.cache.find(r => r.name == "ink")
                self.roles.remove(ink).then(targ.roles.add(ink))
                message.channel.send("Ink Sac dropped!")
              }
            } catch (error) { console.log("You did not drop an Ink Sac") }
          }, 9000)
          //ITEM DROPPED GOLD (BROKE)
          setTimeout(function() {
            try {
              if (!self.roles.cache.some(r => r.name == "broke")) {
                let broke = message.guild.roles.cache.find(r => r.name == "broke")
                self.roles.add(broke).then(targ.roles.remove(broke))
                message.channel.send("Gold lost!")
              }
            } catch (error) { console.log("You were already broke") }
          }, 8200);
          //REMOVE battLE
          setTimeout(function() {
            try {
              battlingRN.delete(message.author.id)
              message.guild.roles.cache.find(r => r.name == "battle").delete()

              message.channel.send("Other battles can now be initiated")
            } catch (error) { console.log("ALready removed (somehow)") }
          }, 8200);
          //ITEM DROPPED BED
          setTimeout(function() {
            try {
              if (self.roles.cache.some(r => r.name == "bed")) {
                let bed = message.guild.roles.cache.find(r => r.name == "bed")
                targ.roles.add(bed)
                message.channel.send("Bed dropped!")
              }
            } catch (error) { console.log("You did not drop a bed") }
          }, 8300);

          //Add Ghost and bed and things
          setTimeout(function() {
            try {
              const bed = message.guild.roles.cache.find(r => r.name == "bed")
              const ghost = message.guild.roles.cache.find(r => r.name == "ghost")
              if (self.roles.cache.some(r => r.name == "bed")) {
                message.channel.send(`${self} was able to prevent becoming a ghost by respawning at the bed they had. Unfortunitely, their home bed was missing or obstructed during battle.`)
                self.roles.remove(bed)
              } else {
                self.roles.add(ghost)
                message.channel.send(`${self} has become a ghost`)
              }
            } catch (error) { console.log("ALready removed (somehow)") }
          }, 8300);





        }



      } else {
        message.channel.send("<:what:954475719994523709>")
        //REMOVE battLE
        setTimeout(function() {
          try {
            battlingRN.delete(message.author.id)
            message.guild.roles.cache.find(r => r.name == "battle").delete()

            message.channel.send("Other battles can now be initiated")
          } catch (error) { console.log("ALready removed (somehow)") }
        }, 8200);
      }



      // the user can type the command ... your command code goes here :)

      // Adds the user to the set so that they can't talk for a minute
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        // Removes the user from the set after a minute
        talkedRecently.delete(message.author.id);
      }, 60000);
    }
  }
}


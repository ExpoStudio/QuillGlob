const { Client, Message, MessageEmbed } = require('discord.js');
const translate = require('@iamtraction/google-translate')
module.exports = {
    name: 'tr',
    /**
     * @param {Client} client
     * @param {Message} message
     * @param {String[]} args
     */
    run: async (client, message, args) => {
      const Discord = require('discord.js')
      const query = args.join(" ");
     try {
      if (!query) return message.reply("Whyare you stupid. YOu have to specify a text in order for me to translate");

      

      const translated = await translate(query, {to: 'es'});
      const embed = new Discord.MessageEmbed()
      .setTitle(`*Here is ${query}, roughly in english`)
      .setDescription(translated.text);
      message.channel.send(`**Translating... "${query}" to spanish...**`).then(setTimeout(function(){message.channel.send("Please wait..."), 2000})).then(setTimeout(function(){message.channel.send(translated.text)}, 3000));
         

     } catch (error) {
        message.channel.send("Yo we cant translate this right now.... ***OOPS***")
        console.log(error)
      };
    },
  };
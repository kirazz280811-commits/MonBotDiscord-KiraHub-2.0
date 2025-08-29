const { Client, GatewayIntentBits } = require('discord.js');
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

const config = require('./config.json');

client.once('ready', () => {
    console.log(`${client.user.tag} est connecté !`);
});

client.on('guildMemberAdd', member => {
    const channel = member.guild.channels.cache.get(config.welcomeChannelId);
    if(channel) channel.send(`Bienvenue sur le serveur, ${member}!`);
});

client.on('guildMemberRemove', member => {
    const channel = member.guild.channels.cache.get(config.goodbyeChannelId);
    if(channel) channel.send(`${member} a quitté le serveur.`);
});

client.on('messageCreate', async message => {
    if(message.author.bot) return;
    if(message.content.toLowerCase() === '!ticket') {
        const ticketChannel = await message.guild.channels.create({
            name: `ticket-${message.author.username}`,
            type: 0,
            permissionOverwrites: [
                { id: message.guild.id, deny: ['ViewChannel'] },
                { id: message.author.id, allow: ['ViewChannel', 'SendMessages'] }
            ]
        });
        ticketChannel.send(`${message.author}, votre ticket est ouvert !`);
    }
});

client.login(config.token);
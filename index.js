const { Client, Collection, AuditLogEvent, Events, GatewayIntentBits,PermissionFlagsBits,  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  Partials,
  SeparatorBuilder,
  SeparatorSpacingSize,
  ContainerBuilder,
  TextDisplayBuilder,
  MessageFlags, } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { token, guildId } = require('./config.json');
const { QuickDB } = require('quick.db');
const { config } = require('process');
const db = new QuickDB();
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildWebhooks,
    GatewayIntentBits.GuildPresences,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildBans
  ],
  partials:[Partials.GuildMember, Partials.GuildScheduledEvent]
});

client.commands = new Collection();
client.prefixCommands = new Collection();
client.cooldowns = new Collection();
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  if ('data' in command && 'execute' in command) {
    client.commands.set(command.data.name, command);
  } else {
    console.warn(`[Avertissement] La commande Slash à ${file} est invalide.`);
  }
}
const prefixPath = path.join(__dirname, 'prefixCommands');
const prefixFiles = fs.readdirSync(prefixPath).filter(file => file.endsWith('.js'));

for (const file of prefixFiles) {
  const command = require(path.join(prefixPath, file));
  if ('name' in command && 'execute' in command) {
    client.prefixCommands.set(command.name, command);

    if (command.aliases) {
      for (const alias of command.aliases) {
        client.prefixCommands.set(alias, command);
      }
    }
    
    console.log(`✅ Commande chargé : ${command.name}`);
  }
}

const eventsPath = path.join(__dirname, 'events');
const folders = fs.readdirSync(eventsPath);
for (const folder of folders) {
  const eventFiles = fs
    .readdirSync(path.join(eventsPath, folder))
    .filter(file => file.endsWith('.js'));

  for (const file of eventFiles) {
    const event = require(path.join(eventsPath, folder, file));
    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args, client));
    } else {
      client.on(event.name, (...args) => event.execute(...args, client));
    }
    console.log(`✅ Event chargé : ${event.name}`);
  }
}


process.on('unhandledRejection', (reason) => console.log(' | Rejet non géré '));
process.on('uncaughtException', (err) => console.log(' | Erreur fatale '));
process.on('uncaughtExceptionMonitor', (err, origin) => console.log(' | Erreur détectée (monitor) '));

client.on('guildCreate', (guild) => {
  if(guild.id === guildId) return
  guild.leave()
  console.log('On ma invité sur un autre serveur que naya j\'ai donc quitté')
})
client.login(token);
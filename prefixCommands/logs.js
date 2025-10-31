const fs = require('fs');
const path = require('path');
const {
  ActionRowBuilder,
  TextDisplayBuilder,
  ButtonBuilder,
  SeparatorBuilder,
  ContainerBuilder,
  MessageFlags,
  ButtonStyle,
  EmbedBuilder,
  StringSelectMenuBuilder,
  SeparatorSpacingSize,
} = require('discord.js');
const { QuickDB } = require('quick.db');
const db = new QuickDB();

module.exports = {
  name: 'logs',
  description: 'Configurer les logs et afficher les protections actives.',
  async execute(message, args) {
    const separateur = new SeparatorBuilder().setSpacing(SeparatorSpacingSize.Large);

    const { autorisation } = require('../utils/checkPermissionOrAuth');
    if (!autorisation(message.member, 'logs')) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setDescription("❌ Tu n'as pas la permission d’utiliser cette commande.")
            .setColor('2f3136'),
        ],
      });
    }

    if (args[0]?.toLowerCase() === 'raidping') {
      const roles = message.mentions.roles.map(r => r.id);
      if (!roles.length) return message.reply('> ⚠️ Mentionne au moins un rôle.');
      await db.set('logsraidping', roles.map(r => `<@&${r}>`).join(', '));
      return message.reply(`> ✅ Rôles de raidping enregistrés : ${roles.map(r => `<@&${r}>`).join(', ')}`);
    }

    if (args[0]?.toLowerCase() === 'channel') {
      const channel = message.mentions.channels.first();
      if (!channel) return message.reply('> ⚠️ Veuillez mentionner un salon.');
      await db.set('logschannel', channel.id);
      return message.reply(`> ✅ Salon de logs défini sur ${channel}`);
    }

    const dbPath = path.join(__dirname, '../data/permissions.json');
    if (!fs.existsSync(dbPath)) {
      return message.reply('❌ Impossible de trouver le fichier `permissions.json`.');
    }

    const permDB = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    const wlEvents = permDB.wl?.events || [];

 
const eventss = {
  channelCreate: 'AntiChannelCreate',
  channelDelete: 'AntiChannelDelete',
  channelUpdate: 'AntiChannelUpdate',
  webhooksUpdate: 'AntiWebhook',
  roleCreate: 'AntiRoleCreate',
  roleUpdate: 'AntiRoleUpdate',
  roleDelete: 'AntiRoleDelete',
  voiceStateUpdate: 'AntiKickVocal',
  guildUpdate: 'AntiGuild Update',
  guildBanRemove: 'AntiUnban',
  guildMemberRemove: 'AntiKick',
  guildMemberAdd: 'AntiBot',
  guildBanAdd: 'AntiBan',
};

 const liste = Object.keys(eventss).map(ev => {
  const label = eventss[ev] || ev; 
  const isProtected = wlEvents.includes(ev);
  return `**${label}** : ${
    isProtected
      ? '`Aucune sanction pour les whitelist`'
      : '`Sanction pour tous les membres`'
  }`;
});
  const embed = new ContainerBuilder()
        .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield — Statut des événements`))
        .addSeparatorComponents(separateur)
        .addTextDisplayComponents(new TextDisplayBuilder().setContent('>>> ' + liste.join('\n')))
        .addSeparatorComponents(separateur)
        
        .addTextDisplayComponents(new TextDisplayBuilder().setContent(`>>> **Salon de logs:** <#${await db.get('logschannel' || 'Aucun Salon')}>\n**Raidping**: ${await db.get('logsraidping') || "Aucun role"}`))
        .addSeparatorComponents(separateur)
      message.reply({ components: [embed], flags:MessageFlags.IsComponentsV2 });
      
  },
};

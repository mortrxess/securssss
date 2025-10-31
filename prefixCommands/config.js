const fs = require('fs');
const path = require('path');
const {
  ActionRowBuilder,
  StringSelectMenuBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
    ContainerBuilder,
  TextDisplayBuilder,
  MessageFlags,
  SeparatorBuilder,
  SeparatorSpacingSize
} = require('discord.js');

const sensitiveEvents = [
  'channelCreate','channelDelete', 'channelUpdate',
  'webhooksUpdate',
  'roleCreate','roleUpdate','roleDelete',
  'voiceStateUpdate',
  'guildUpdate','guildBanRemove',
  'guildMemberRemove','guildMemberAdd','guildBanAdd'
];

const eventLabels = {
  channelCreate: 'AntiChannelCreate',
  channelDelete: 'AntiChannelDelete',
  channelUpdate: 'AntiChannelUpdate',
  webhooksUpdate: 'AntiWebhook',
  roleCreate: 'AntiRoleCreate',
  roleUpdate: 'AntiRoleUpdate',
  roleDelete: 'AntiRoleDelete',
  voiceStateUpdate: 'Vocal',
  guildUpdate: 'AntiGuildUpdate',
  guildBanRemove: 'AntiUnban',
  guildMemberRemove: 'AntiKick',
  guildMemberAdd: 'AntiBot',
  guildBanAdd: 'AntiBan',
};


module.exports = {
  name: 'config',
  description: 'Configurer les rôles et les événements de sécurité (Whitelist / Owner).',
  async execute(message, args, client) {
    const mentionedRoles = message.mentions.roles.map(r => r.id);
    const dbPath = path.join(__dirname, '../data/permissions.json');

    if (!fs.existsSync(dbPath)) fs.writeFileSync(dbPath, JSON.stringify({}, null, 2));
    const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

    const permSelect = new StringSelectMenuBuilder()
      .setCustomId('select_perm_level')
      .setPlaceholder('🛠️ Choisis un niveau d’accès')
      .addOptions([
        {
          label: 'Whitelist',
          value: 'wl'
        }
      ]);

    const permRow = new ActionRowBuilder().addComponents(permSelect);
   const separateur = new SeparatorBuilder()
    .setSpacing(SeparatorSpacingSize.Large)


    
const embed = new ContainerBuilder()
.addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Configuration`))
.addSeparatorComponents(separateur)
.addTextDisplayComponents(new TextDisplayBuilder().setContent("> Sélectionne un niveau d’accès (`Whitelist` ou `Owner`) pour y associer des rôles et des événements."))
.addSeparatorComponents(separateur)
.addActionRowComponents(permRow)
.addSeparatorComponents(separateur)

    const msg = await message.reply({ flags: MessageFlags.IsComponentsV2, components:[embed] });

    const collector = msg.createMessageComponentCollector({
      time: 90_000,
      filter: i => i.user.id === message.author.id,
    });

    collector.on('collect', async (interaction) => {
      if (interaction.customId === 'select_perm_level') {
        const permLevel = interaction.values[0];
        if (!db[permLevel]) db[permLevel] = { roles: [], events: [] };

        for (const roleId of mentionedRoles) {
          if (!db[permLevel].roles.includes(roleId)) {
            db[permLevel].roles.push(roleId);
          }
        }

const eventChunks = chunkArray(sensitiveEvents, 25);
const selectMenus = eventChunks.map((chunk, i) =>
  new StringSelectMenuBuilder()
    .setCustomId(`select_events_${i}`)
    .setPlaceholder(`📌 Page ${i + 1} des événements`)
    .setMinValues(0)
    .setMaxValues(chunk.length)
    .addOptions(
      chunk.map(ev => ({
        label: eventLabels[ev] || ev, 
        value: ev,
        description: `Surveiller l'événement "${eventLabels[ev] || ev}"`,
        default: db[permLevel].events.includes(ev),
      }))
    )
);


        const eventRows = selectMenus.map(menu => new ActionRowBuilder().addComponents(menu));

        const deployBtn = new ButtonBuilder()
          .setCustomId('deploy_config')
          .setLabel('✅ Configuré')
          .setStyle(ButtonStyle.Success);

        const actionRow = new ActionRowBuilder().addComponents(deployBtn);

        
const embed = new ContainerBuilder()
.addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Configuration ${permLevel === 'wl' ? 'Whitelist ' : 'Owner '}`))
.addSeparatorComponents(separateur)
.addTextDisplayComponents(new TextDisplayBuilder().setContent("> Sélectionne un niveau d’accès (`Whitelist`) pour y associer des rôles et des événements."))
.addSeparatorComponents(separateur)
.addActionRowComponents(...eventRows, actionRow) 
//.addSeparatorComponents(separateur)
await interaction.update({
         
          components: [embed]
        });

        const subCollector = msg.createMessageComponentCollector({
          time: 120_000,
          filter: i => i.user.id === message.author.id,
        });

        subCollector.on('collect', async i => {
          if (i.customId.startsWith('select_events_')) {
            const selected = new Set(i.values);
            for (const row of msg.components) {
              const menu = row.components[0];
              if (menu.customId !== i.customId && menu.options) {
                for (const opt of menu.options) {
                  if (opt.default) selected.add(opt.value);
                }
              }
            }

            db[permLevel].events = [...selected];
            fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
            await i.reply({ content: `> Événements mis à jour pour **${permLevel.toUpperCase()}**.`, ephemeral: true });
          }

          else if (i.customId === 'deploy_config') {
            fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

            const roles = db[permLevel].roles.map(r => `<@&${r}>`).join(', ') || '*Aucun rôle*';
            const events = db[permLevel].events.map(e => `\`${e}\``).join(', ') || '*Aucun événement*';

            const disabledRows = [...eventRows, actionRow].map(row => {
              row.components.forEach(c => c.setDisabled(true));
              return row;
            });
const embed = new ContainerBuilder()
.addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Configuration déployée`))
.addSeparatorComponents(separateur)
.addTextDisplayComponents(new TextDisplayBuilder().setContent(`> Événements : \`${events}\``))
.addSeparatorComponents(separateur)
.addActionRowComponents(disabledRows)

            await i.update({
              components: disabledRows
            });

            collector.stop();
            subCollector.stop();
          }
        });

        subCollector.on('end', async () => {
          try {
            const disabledRows = [...eventRows, actionRow].map(row => {
              row.components.forEach(c => c.setDisabled(true));
              return row;
            });

            await msg.edit({
              content: '⏰ Temps écoulé — le panneau de configuration est désactivé.',
              components: disabledRows
            });
          } catch (e) {
          }
        });
      }
    });
  }
};

function chunkArray(array, size) {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

const { Client, Collection, AuditLogEvent, Events, GatewayIntentBits,PermissionFlagsBits,  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  ContainerBuilder,
  TextDisplayBuilder,
  MessageFlags, } = require('discord.js');


const { getUserLevel } = require('../../utils/checkPermissionOrAuth');

const { retirerPermissionsRole } = require('../../utils/perms');

  
  const ownerChannelCounterRoLe = new Map();
  
  
  
  
  
  
  const separateur = new SeparatorBuilder()
  .setSpacing(SeparatorSpacingSize.Large)
  
  const button = new ButtonBuilder()
      .setCustomId('reactiver_perms_role')
      .setLabel('🔓 Réactiver les permissions')
      .setStyle(ButtonStyle.Secondary);
  
  const row = new ActionRowBuilder().addComponents(button);
  const path = require('path');
    const fs = require('fs')
    
    const data = fs.readFileSync(path.join(__dirname, '../../data/permissions.json'), 'utf8');
    const perms = JSON.parse(data);
    const {QuickDB} = require('quick.db')
    const db = new QuickDB()
module.exports = {
  name: 'roleDelete',

  async execute(role, client) {
  const logsChannel = client.channels.cache.get( await db.get('logschannel'))
  

      const fetchedLogs = await role.guild.fetchAuditLogs({
        limit: 8,
        type: AuditLogEvent.RoleDelete,
      });
    const creationLog = fetchedLogs.entries.find(
      e => e.target?.id === role.id
    );
      if (!creationLog) return console.log(`❌ Impossible de trouver qui a créé ${role.name}`);
  
      
  const { executor, target } = creationLog;
  
      const member = await role.guild.members.fetch(executor.id).catch(() => null);
      if (!member) return;
      const level = getUserLevel(member);
      if (executor.id === client.user.id) return;
      if (level === 'sys') { return console.log(`⚙️ ${executor.tag} (SYS) a créé ${role.name} — aucune protection.`);}
                  if (perms.wl && perms.wl.events && perms.wl.events.includes('roleDelete')) {
                    
      if (level === 'wl') {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Rôle supprimé`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à supprimé <@&${role.id}> (**${role.name}**)\n- *La sécurité à était configuré pour faire en sorte que cette action ne sanctionne pas l'auteur si il est whitelist.*`))
  .addActionRowComponents(row)
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        
        }  else if (!level) {  
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Rôle supprimé`))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à supprimé <@&${role.id}> (**${role.name}**) alors que celui-ci est n'a aucune permission sur le bot.\n - Les permissions permettant la modification des rôle ont été retirées pour tous les rôles sur le serveur.`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
      }
                  }
     
                   await role.guild.roles.create({
      name: role.name,
      color: role.color,
      hoist: role.hoist,
      mentionable: role.mentionable,
      hoist: role.hoist,
      permissions: role.permissions,
      reason: `Rôle recréé automatiquement après suppression par ${executor.tag}`
    });

    await retirerPermissionsRole(role);
      if (!level) {
        
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Rôle supprimé`))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à supprimé <@&${role.id}> (**${role.name}**)\n - Les permissions permettant la modification des rôle ont été retirées pour tous les rôles sur le serveur.`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
      }
      if (level === 'wl') {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Rôle supprimé`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à supprimé <@&${role.id}> (**${role.name}**)\n - Les permissions permettant la modification des rôle ont été retirées pour tous les rôles sur le serveur.`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        
        } 
  
  

  } }
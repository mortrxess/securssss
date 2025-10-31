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
  name: 'roleUpdate',

  async execute(oldRole, newRole, client) {
  const logsChannel = client.channels.cache.get( await db.get('logschannel'))
  

  
      const fetchedLogs = await oldRole.guild.fetchAuditLogs({
        limit: 1,
        type: AuditLogEvent.RoleUpdate,
      });
  
      const creationLog = fetchedLogs.entries.first();
      if (!creationLog) return console.log(`❌ Impossible de trouver qui a créé ${newRole.name}`);
  
      
  const { executor, target } = creationLog;
  
      const member = await oldRole.guild.members.fetch(executor.id).catch(() => null);
      if (!member) return;
      const level = getUserLevel(member);
      if (executor.id === client.user.id) return;
      if (level === 'sys') { return console.log(`⚙️ ${executor.tag} (SYS) a créé ${newRole.name} — aucune protection.`);}
      
if (perms.wl && perms.wl.events && perms.wl.events.includes('roleUpdate')) {
      
      if (level === 'wl') {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Rôle modifié`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à modifié <@&${newRole.id}> (**${newRole.name}**)\n - Les permissions permettant la modification des rôle ont été retirées pour tous les rôles sur le serveur.`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        } else if  (!level) {
            if (oldRole.permissions.bitfield !== newRole.permissions.bitfield) {
      await newRole.setPermissions(oldRole.permissions);
      console.log(`🔧 Permissions du rôle ${newRole.name} restaurées`);
    }
    
    await retirerPermissionsRole(newRole);

  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Rôle modifié`))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à modifié <@&${newRole.id}> (**${newRole.name}**) \n- *La sécurité à était configuré pour faire en sorte que cette action ne sanctionne pas l'auteur si il est whitelist.*`))
  .addActionRowComponents(row)
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)  
    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
      }
    }
        
      if (oldRole.permissions.bitfield !== newRole.permissions.bitfield) {
      await newRole.setPermissions(oldRole.permissions);
      console.log(`🔧 Permissions du rôle ${newRole.name} restaurées`);
    }
    
    await retirerPermissionsRole(newRole);

      if (!level) {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Rôle modifié`))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à modifié <@&${newRole.id}> (**${newRole.name}**) alors que celui-ci est n'a aucune permission sur le bot.\n - Les permissions permettant la modification des rôle ont été retirées pour tous les rôles sur le serveur.`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)  
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
      }
      if (level === 'wl') {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Rôle modifié`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à modifié <@&${newRole.id}> (**${newRole.name}**)\n - Les permissions permettant la modification des rôle ont été retirées pour tous les rôles sur le serveur.`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        } 
  
  

  } }
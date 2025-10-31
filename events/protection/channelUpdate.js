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

const { retirerPermissions } = require('../../utils/perms');

  
  const ownerChannelCounter = new Map();
  
  
  
  
  
  
  
  const separateur = new SeparatorBuilder()
  .setSpacing(SeparatorSpacingSize.Large)
  
  const button = new ButtonBuilder()
      .setCustomId('reactiver_perms')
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
  name: 'channelUpdate',

  async execute(oldChannel, newChannel, client) {
  

    const logs = await oldChannel.guild.fetchAuditLogs({ limit: 5 });
    const creationLog = logs.entries.find(e =>
      e.target?.id === oldChannel.id &&
      [AuditLogEvent.ChannelUpdate, AuditLogEvent.ChannelOverwriteUpdate].includes(e.action)
    );


    
    const { executor, target } = creationLog;
    const member = await newChannel.guild.members.fetch(executor.id).catch(() => null);
    const level = getUserLevel(member);
    if (executor.id === client.user.id) return;
    if (level === 'sys') { return console.log(`⚙️ ${executor.tag} (SYS) a supprimé ${channel.name} — aucune protection.`);}
           if (perms.wl && perms.wl.events && perms.wl.events.includes('channelUpdate')) {
             if (level === 'wl') {
            
    const embed = new ContainerBuilder()
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Salon modifié.`))
    .addSeparatorComponents(separateur)
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Aucune sécurité) à modifié <#${newChannel.id}> (**${newChannel.name}**)\n- *La sécurité à était configuré pour faire en sorte que cette action ne sanctionne pas l'auteur si il est whitelist.*`))
    .addSeparatorComponents(separateur)
    .addActionRowComponents(row)
    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
      
    } else {
    if (!level) {
      
    await newChannel.permissionOverwrites.set(oldChannel.permissionOverwrites.cache);
    retirerPermissions(newChannel)
    const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Salon modifié`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à modifié <#${newChannel.id}> (**${newChannel.name}**) alors que celui-ci n'a aucune permission sur le bot.\n- *Les permissions de modification des salons ont été retirées pour tous les rôles du serveur.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });;
  
    }
  }
           }

    if (!level ) {
    const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Salon modifié`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à modifié <#${newChannel.id}> (**${newChannel.name}**) alors que celui-ci n'a aucune permission sur le bot.\n- *Les permissions de modification des salons ont été retirées pour tous les rôles du serveur.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });;
  
    }
    if (level === 'wl') {
            
    const embed = new ContainerBuilder()
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Salon modifié.`))
    .addSeparatorComponents(separateur)
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à modifié <#${newChannel.id}> (**${newChannel.name}**)\n- *Les permissions de modification des salons ont été retirées pour tous les rôles du serveur.*`))
    .addSeparatorComponents(separateur)
    .addActionRowComponents(row)
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
      
    }



  } }
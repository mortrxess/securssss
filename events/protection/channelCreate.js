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
  name: 'channelCreate',

  async execute(channel, client) {
    

      const fetchedLogs = await channel.guild.fetchAuditLogs({
        limit: 1,
        type: AuditLogEvent.ChannelCreate,
      });
  
      const creationLog = fetchedLogs.entries.first();
      if (!creationLog) return console.log(`❌ Impossible de trouver qui a créé ${channel.name}`);
  
      
  const { executor, target } = creationLog;
  
      const member = await channel.guild.members.fetch(executor.id).catch(() => null);
      if (!member) return;
      const level = getUserLevel(member);
      if (target.id !== channel.id) return;
      if (executor.id === client.user.id) return;
      if (level === 'sys') { return console.log(`⚙️ ${executor.tag} (SYS) a créé ${channel.name} — aucune protection.`);}
          if (perms.wl && perms.wl.events && perms.wl.events.includes('channelCreate')) {
            
  
      if (level === 'wl') {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Salon crée`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Aucune sécurité) à crée <#${channel.id}> (**${channel.name}**) \n- *Les permissions qui permet la création des salons à été retirées pour tous les rôles du serveur.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });  
  } 

      if (!level) {
        
    channel.delete()
    await retirerPermissions(channel);

    const embed = new ContainerBuilder()
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Salon crée`))
    .addSeparatorComponents(separateur)
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à supprimé <#${channel.id}> (**${channel.name}**) alors que celui-ci n'a aucune permission sur le bot.\n- *Les permissions qui permet la création des salons à été retirées pour tous les rôles du serveur.*`))
    .addActionRowComponents(row)
    .addSeparatorComponents(separateur)
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
 }
} else {
    
    channel.delete()
    await retirerPermissions(channel);

      if (!level) {
    const embed = new ContainerBuilder()
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Salon crée`))
    .addSeparatorComponents(separateur)
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à supprimé <#${channel.id}> (**${channel.name}**) alors que celui-ci n'a aucune permission sur le bot.\n- *Les permissions qui permet la création des salons à été retirées pour tous les rôles du serveur.*`))
    .addActionRowComponents(row)
    .addSeparatorComponents(separateur)
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
 }
      if (level === 'wl') {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Salon crée`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à crée <#${channel.id}> (**${channel.name}**) \n- *Les permissions qui permet la création des salons à été retirées pour tous les rôles du serveur.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    return await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });  

      }
  
    
  
        
      }
  

  } }
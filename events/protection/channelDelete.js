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
  name: 'channelDelete',

  async execute(channel, client) {
        const fetchedLogs = await channel.guild.fetchAuditLogs({
          limit: 1,
          type: AuditLogEvent.ChannelDelete,
        });
    
        const creationLog = fetchedLogs.entries.first();
        if (!creationLog) return console.log(`❌ Impossible de trouver qui a créé ${channel.name}`);
    
        
    const { executor, target } = creationLog;
    
        const member = await channel.guild.members.fetch(executor.id).catch(() => null);
        const level = getUserLevel(member);
        if (target.id !== channel.id) return;
        if (executor.id === client.user.id) return;
        if (level === 'sys') { return console.log(`⚙️ ${executor.tag} (SYS) a supprimé ${channel.name} — aucune protection.`);}
           if (perms.wl && perms.wl.events && perms.wl.events.includes('channelDelete')) {
            
        if (level === 'wl') {
    const embed = new ContainerBuilder()
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Salon supprimé`))
    .addSeparatorComponents(separateur)
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Aucune securité) à supprimé <#${channel.id}> (**${channel.name}**).\n- *La sécurité à était configuré pour faire en sorte que cette action ne sanctionne pas l'auteur si il est whitelist.*`))
    .addSeparatorComponents(separateur)
    .addActionRowComponents(row)
      await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
          
      } else if(!level){
        
        await channel.guild.channels.create({
          name: channel.name,
          type: channel.type,
          topic: channel.topic ?? null,
          nsfw: channel.nsfw ?? false,
          parent: channel.parent ?? null,
          position: channel.position,
          permissionOverwrites: channel.permissionOverwrites.cache.map(overwrite => ({
            id: overwrite.id,
            allow: overwrite.allow.bitfield,
            deny: overwrite.deny.bitfield,
            type: overwrite.type,
          })),
          reason: `ANTI CHANNEL DELETE -> AUTEUR ${executor.tag}`,
        });
    
      
    await retirerPermissions(channel);

  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Salon supprimé`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à supprimé <#${channel.id}> (**${channel.name}**) alors que celui-ci n'a aucune permission sur le bot.\n- *Les permissions qui permet la suppression des salons à été retirées pour tous les rôles du serveur.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        } 
    
           } else { 
          
        await channel.guild.channels.create({
          name: channel.name,
          type: channel.type,
          topic: channel.topic ?? null,
          nsfw: channel.nsfw ?? false,
          parent: channel.parent ?? null,
          position: channel.position,
          permissionOverwrites: channel.permissionOverwrites.cache.map(overwrite => ({
            id: overwrite.id,
            allow: overwrite.allow.bitfield,
            deny: overwrite.deny.bitfield,
            type: overwrite.type,
          })),
          reason: `ANTI CHANNEL DELETE -> AUTEUR ${executor.tag}`,
        });
    
      
    await retirerPermissions(channel);
  
        if (!level) {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Salon supprimé`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à supprimé <#${channel.id}> (**${channel.name}**) alors que celui-ci n'a aucune permission sur le bot.\n- *Les permissions qui permet la suppression des salons à été retirées pour tous les rôles du serveur.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        } 
    
        if (level === 'wl') {
    const embed = new ContainerBuilder()
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Salon supprimé`))
    .addSeparatorComponents(separateur)
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à supprimé <#${channel.id}> (**${channel.name}**).\n- *Les permissions qui permet la suppression des salons à été retirées pour tous les rôles du serveur.*`))
    .addSeparatorComponents(separateur)
    .addActionRowComponents(row)
      await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
          
      }
           }

  } }
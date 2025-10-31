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

const { retirerPermissionsBan } = require('../../utils/perms');

  
  const KICK_THRESHOLD = 2;       
const WINDOW_MS = 24 * 60 * 60 * 1000; 
const kicksTracker = new Map();

  
  
  
  
  
  
  const separateur = new SeparatorBuilder()
  .setSpacing(SeparatorSpacingSize.Large)
  
  const button = new ButtonBuilder()
      .setCustomId('reactiver_perms_ban')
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
  name: 'guildBanRemove',

  async execute(ban, client) {
    const fetchedLogs = await ban.guild.fetchAuditLogs({
        limit: 1,
        type: AuditLogEvent.MemberBanAdd,
      });
  
      const creationLog = fetchedLogs.entries.first();
      if (!creationLog) return console.log(`❌ Impossible de trouver `);



      const { executor, user } = creationLog;
      const member = await ban.guild.members.fetch(executor.id).catch(() => null);
      if (!member) return;
      const level = getUserLevel(member);
      if (executor.id === client.user.id) return;
      if (level === 'sys') { return console.log(`⚙️ ${executor.tag} (SYS) a ban — aucune protection.`);}

      
      if (!kicksTracker.has(guild.id)) kicksTracker.set(guild.id, new Map());
      const guildData = kicksTracker.get(guild.id);
      if (!guildData.has(executor.id)) guildData.set(executor.id, []);
      const timestamps = guildData.get(executor.id);
      const now = Date.now();
      timestamps.push(now);
      const recentKicks = timestamps.filter(t => now - t < WINDOW_MS);
      guildData.set(executor.id, recentKicks);
      
if (perms.wl && perms.wl.events && perms.wl.events.includes('guildBanRemove')) {
    
      if (level === 'wl') {
    const embed = new ContainerBuilder()
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Utilisateur débanni `))  
    .addSeparatorComponents(separateur)
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à débanni <@${ban.user.id}> (**${ban.user.tag}**)\n- *La sécurité à était configuré pour faire en sorte que cette action ne sanctionne pas l'auteur si il est whitelist.*`))
    .addSeparatorComponents(separateur)
   .addActionRowComponents(row)
   .addSeparatorComponents(separateur)

    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        
     
 

     
      } else  if (!level) {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Utilisateur débanni `))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à débanni <@${ban.user.id}> (**${ban.user.tag}**) alors que celui-ci n'a qucune permission sur le bot.\n - *Les permissions permettant de retirer le ban d'un utilisateur ont été retirées pour tous les rôles du serveur.* `))
  .addSeparatorComponents(separateur)
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  
      ban.guild.members.cache.get(executor.id).ban({ reason: 'Naya Shield AntiUnBan' }).catch(err => {return})
      await ban.guild.members.ban(user.id, { reason: 'Réban automatique après déban' });
      await retirerPermissionsBan(ban);
    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
    }  
   
}
      ban.guild.members.cache.get(executor.id).ban({ reason: 'Naya Shield AntiUnBan' }).catch(err => {return})
      await ban.guild.members.ban(user.id, { reason: 'Réban automatique après déban' });
      await retirerPermissionsBan(ban);
      if (!level) {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Utilisateur débanni `))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à débanni <@${ban.user.id}> (**${ban.user.tag}**) alors que celui-ci n'a qucune permission sur le bot.\n - *Les permissions permettant de retirer le ban d'un utilisateur ont été retirées pour tous les rôles du serveur.* `))
  .addSeparatorComponents(separateur)
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
    }  
      if (level === 'wl') {
        if (recentKicks.length >= KICK_THRESHOLD) {
        const executorMember = await ban.guild.members.fetch(executor.id).catch(() => null);
        if (executorMember && executorMember.kickable) {
          executorMember.ban({ reason:'Naya Shield AntiUnban '}).catch(err => {return})
    const embed = new ContainerBuilder()
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Utilisateur débanni `))  
    .addSeparatorComponents(separateur)
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à débanni <@${ban.user.id}> (**${ban.user.tag}**)\n -* Les permissions permettant de dbannir un utilisateur ont été retirées pour tous les rôles du serveur.* `))
    .addSeparatorComponents(separateur)
   .addActionRowComponents(row)
   .addSeparatorComponents(separateur)

    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        
     
 
}
        } 
      }
   
  

  } }
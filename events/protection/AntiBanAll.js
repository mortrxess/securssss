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

  
  const KICK_THRESHOLD = 3;       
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
  name: 'guildBanAdd',

  async execute(ban, client) {
    const guild = ban.guild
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
      
      ban.guild.members.unban(ban.user.id).catch(err =>  { return })
      await retirerPermissionsBan(ban);
  
      if ( !level  ) {
        guild.members.cache.get(executor.id).ban({ reason: 'Naya Shield Antiban' }).catch(err => {return})
        console.log(`🛡️ ${executor.tag} (WL) protection immédiate.`);
      
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Utilisateur banni `))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à banni <@${ban.user.id}> (**${ban.user.tag}**) alors que celui-ci n'a qucune permission sur le bot.\n - *Les permissions permettant de bannir ont été retirées pour tous les rôles du serveur.* `))
  .addSeparatorComponents(separateur)
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  
  
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
  
      
    }  
      if (level === 'wl') {
      
              if (recentKicks.length >= KICK_THRESHOLD) {
        const executorMember = await ban.guild.members.fetch(executor.id).catch(() => null);
        if (executorMember && executorMember.kickable) {
          executorMember.ban({ reason:'Naya Shield Anti ban '}).catch(err => {return})
          
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Utilisateur banni `))  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à banni <@${ban.user.id}> (**${ban.user.tag}**)\n -* Les permissions permettant de bannir ont été retirées pour tous les rôles du serveur.* `))
  .addSeparatorComponents(separateur)
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        
     
 
}
        } 
      }
  

  } }
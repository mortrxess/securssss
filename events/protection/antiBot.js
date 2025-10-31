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

const { retirerPermissionAdmin } = require('../../utils/perms');

  
  const KICK_THRESHOLD = 3;        
const WINDOW_MS = 24 * 60 * 60 * 1000; 
const kicksTracker = new Map();

  
  
  
  
  
  
  const separateur = new SeparatorBuilder()
  .setSpacing(SeparatorSpacingSize.Large)
  
  const button = new ButtonBuilder()
      .setCustomId('reactiver_perms_bot')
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
  name: 'guildMemberAdd',

  async execute(member, client) {
  const logsChannel = client.channels.cache.get( await db.get('logschannel'))
    if(!member.user.bot)  return   
      const fetchedLogs = await member.guild.fetchAuditLogs({
        limit: 1,
        type: AuditLogEvent.BotAdd,
      });
  
      const creationLog = fetchedLogs.entries.first();
      if (!creationLog) return console.log(`❌ Impossible de trouver `);



  const { executor, user } = creationLog;

      const members = await member.guild.members.fetch(executor.id).catch(() => null);
      if (!members) return;
      const level = getUserLevel(member);
      if (executor.id === client.user.id) return;
      if (level === 'sys') { return console.log(`⚙️ ${executor.tag} (SYS) a ban — aucune protection.`);}
          
if (perms.wl && perms.wl.events && perms.wl.events.includes('guildMemberAdd')) {
  if (level === 'wl') {
      
          
  const embed = new ContainerBuilder()
  
 
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Nouveau Bot `))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Aucune sécurité) à ajouté le bot <@${member.user.id}> (**${member.user.tag}**)\n- *La sécurité à était configuré pour faire en sorte que cette action ne sanctionne pas l'auteur si il est whitelist.*`))
  .addSeparatorComponents(separateur)
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)

    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
  } else if ( !level  ) {
    
        member.guild.members.cache.get(member.user.id).ban({ reason: 'Naya Shield ANTI BOT' }).catch(err => {return})
 
  await retirerPermissionAdmin(member);     
  const embed = new ContainerBuilder()

  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Nouveau Bot `))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à ajouté le bot <@${member.user.id}> (**${member.user.tag}**) alors que celui-ci n'a aucune permission sur le bot.\n - *Les permissions permettant d'ajouter un bot ont été retirées pour tous les rôles du serveur.* `))
  .addSeparatorComponents(separateur)
  .addSeparatorComponents(separateur)
  .addActionRowComponents(row)
    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
  
      
    } 
}
  
        member.guild.members.cache.get(member.user.id).ban({ reason: 'Naya Shield ANTI BOT' }).catch(err => {return})
      if ( !level  ) {
  const embed = new ContainerBuilder()

  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Nouveau Bot `))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à ajouté le bot <@${member.user.id}> (**${member.user.tag}**) alors que celui-ci n'a aucune permission sur le bot.\n - *Les permissions permettant d'ajouter un bot ont été retirées pour tous les rôles du serveur.* `))
  .addSeparatorComponents(separateur)
  .addSeparatorComponents(separateur)
  .addActionRowComponents(row)
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
  
      
    }  
      if (level === 'wl') {
      
          
  const embed = new ContainerBuilder()
  
 
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Nouveau Bot `))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à ajouté le bot <@${member.user.id}> (**${member.user.tag}**)\n -* Les permissions permettant d'ajouter un bot ont été retirées pour tous les rôles du serveur.* `))
  .addSeparatorComponents(separateur)
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)

    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        
        
      }
 
  

  } }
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

const { retirerPermissionsWebhook } = require('../../utils/perms');


  
  
  
  const separateur = new SeparatorBuilder()
  .setSpacing(SeparatorSpacingSize.Large)
  
  const button = new ButtonBuilder()
      .setCustomId('reactiver_perms_webhook')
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
  name: 'webhooksUpdate',

  async execute(channel, client) {
    const fetchedLogs = await channel.guild.fetchAuditLogs({
        limit: 1,
        type: AuditLogEvent.WebhookCreate,
      });
  
      const creationLog = fetchedLogs.entries.first();
      if (!creationLog) return console.log(`❌ Impossible de trouver `);



  const { executor, target } = creationLog;
  
      const member = await channel.guild.members.fetch(executor.id).catch(() => null);
      if (!member) return;
      const level = getUserLevel(member);
      if (executor.id === client.user.id) return;
      if (level === 'sys') { return console.log(`⚙️ ${executor.tag} (SYS) a ban — aucune protection.`);}

if (perms.wl && perms.wl.events && perms.wl.events.includes('webhooksUpdate')) {
   
      if (level === 'wl') {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Webhook crée  `))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) a créé le webhook **${target.name}** dans le salon <#${channel.id}> \n - Les permissions permettant la modification des rôle ont été retirées pour tous les rôles sur le serveur.`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur) 
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
    } else   if ( !level  ) {
  await retirerPermissionsWebhook(channel);  
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Webhook crée `))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> a créé le webhook **${target.name}** dans le salon <#${channel.id}> alors que celui-ci n'a qucune permission sur le bot.\n - *Les permissions permettant la création d'un webhook ont été retirées pour tous les rôles du serveur.* `))
  .addSeparatorComponents(separateur)
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
      }  
}

  await retirerPermissionsWebhook(channel);
 
  
  
      if ( !level  ) {
        console.log(`🛡️ ${executor.tag} (WL) protection immédiate.`);    
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Webhook crée `))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> a créé le webhook **${target.name}** dans le salon <#${channel.id}> alors que celui-ci n'a qucune permission sur le bot.\n - *Les permissions permettant la création d'un webhook ont été retirées pour tous les rôles du serveur.* `))
  .addSeparatorComponents(separateur)
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
      }  
      if (level === 'wl') {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Webhook crée  `))  
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) a créé le webhook **${target.name}** dans le salon <#${channel.id}> \n -* Les permissions permettant la création d'un webhook ont été retirées pour tous les rôles du serveur.* `))
  .addSeparatorComponents(separateur) 
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
    }
  } 
}
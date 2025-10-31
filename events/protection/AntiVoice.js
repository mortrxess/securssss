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

const { retirerPermissionsVocal } = require('../../utils/perms');

  
  const ownerChannelCounter = new Map();
  
  
  
  
  
  
  
  const separateur = new SeparatorBuilder()
  .setSpacing(SeparatorSpacingSize.Large)
  
  const button = new ButtonBuilder()
      .setCustomId('reactiver_perms_vocal')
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
  name: 'voiceStateUpdate',

  async execute(oldState, newState, client) {
const guild = oldState.guild  

      if (oldState.channelId && !newState.channelId) {    

      const fetchedLogs = await oldState.guild.fetchAuditLogs({
        limit: 1,
        type: AuditLogEvent.MemberDisconnect,
      });
        const creationLog = fetchedLogs.entries.first();
        if (!creationLog) return;
        const { executor, target } = creationLog;
        if (executor.id === client.user.id) return;
        const member = await guild.members.fetch(executor.id).catch(() => null);
        if (!member) return;
        const level = getUserLevel(member);

      if (level === 'sys') { return console.log(`⚙️ ${executor.tag} (SYS) a modifié ${oldState.id} — aucune protection.`);}
      
if (perms.wl && perms.wl.events && perms.wl.events.includes('voiceStateUpdate')) {
       if (level === 'wl') {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Membre kick d'un salon vocal`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Aucune sécurité) à deconnecté un utilisateur\n- *La sécurité à était configuré pour faire en sorte que cette action ne sanctionne pas l'auteur si il est whitelist.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  
    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        
       } else if (!level) {
        retirerPermissionsVocal(oldState)
        console.log(`🛡️ ${executor.tag} (WL) a modifié ${oldState.tag} — protection immédiate.`);
      
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Membre kick d'un salon vocal`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}>  à deconnecté un utilisateur d'un salon vocal lors que celui-ci n'a aucune permission sur le bot.\n- *Les permissions qui la modification du serveur à été retirées pour tous les rôles du serveur.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  
    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        
      }
}


        retirerPermissionsVocal(oldState)
      if (!level) {
        console.log(`🛡️ ${executor.tag} (WL) a modifié ${oldState.tag} — protection immédiate.`);
      
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Membre kick d'un salon vocal`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}>  à deconnecté  d'un salon vocal lors que celui-ci n'a aucune permission sur le bot.\n- *Les permissions qui la modification du serveur à été retirées pour tous les rôles du serveur.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        
      }
      if (level === 'wl') {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Membre kick d'un salon vocal`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à deconnecté  \n- *Les permissions qui permet la modification du serveur à été retirées pour tous les rôles du serveur.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
  
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
        
      }
    }
  

  } }
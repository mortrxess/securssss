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

const { retirerPermissionsGuild } = require('../../utils/perms');

  
  
  
  
  
  
  
  
  const separateur = new SeparatorBuilder()
  .setSpacing(SeparatorSpacingSize.Large)
  
  const button = new ButtonBuilder()
      .setCustomId('reactiver_perms_guild')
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
  name: 'guildUpdate',

  async execute(oldGuild, newGuild, client) {
    const fetchedLogs = await oldGuild.fetchAuditLogs({
        limit: 1,
        type: AuditLogEvent.GuildUpdate,
      });
  
      const creationLog = fetchedLogs.entries.first();
      if (!creationLog) return console.log(`❌ Impossible de trouver qui a créé ${newGuild.name}`);
  
      
  const { executor, target, changes } = creationLog;
  
      const member = await newGuild.members.fetch(executor.id).catch(() => null);
      if (!member) return;
      const level = getUserLevel(member);
      if (target.id !== newGuild.id) return;
      if (executor.id === client.user.id) return;
      if (level === 'sys') { return console.log(`⚙️ ${executor.tag} (SYS) a modifié ${oldGuild.name} — aucune protection.`);}
      if (perms.wl && perms.wl.events && perms.wl.events.includes('guildUpdate')) {
             if (level === 'wl') {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Modification du serveur`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents( new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Aucune sécurité) à modifié le serveur  \`${newGuild.name}\` \n- *La sécurité à était configuré pour faire en sorte que cette action ne sanctionne pas l'auteur si il est whitelist.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
  
      } else if (!level) {
      
      const nameChange = changes.find(c => c.key === "name");
      if (nameChange && nameChange.new === newGuild.name) {
        await newGuild.setName(oldGuild.name, `Nom modifié par ${executor.tag}`);
        console.log(`🔁 Ancien nom rétabli : "${oldGuild.name}"`);
      } 
      
    await retirerPermissionsGuild(newGuild);
  
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Modification du serveur`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à modifié \`${newGuild.name}\` alors que celui-ci n'a aucune permission sur le bot.\n- *Les permissions qui la modification du serveur à été retirées pour tous les rôles du serveur.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    return client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
      
      }


      } else {
        const nameChange = changes.find(c => c.key === "name");
      if (nameChange && nameChange.new === newGuild.name) {
        await newGuild.setName(oldGuild.name, `Nom modifié par ${executor.tag}`);
        console.log(`🔁 Ancien nom rétabli : "${oldGuild.name}"`);
      } 
      
    await retirerPermissionsGuild(newGuild);
  
      if (!level) {
        console.log(`🛡️ ${executor.tag} (WL) a modifié ${oldGuild.name} — protection immédiate.`);
      
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Modification du serveur`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> à modifié \`${newGuild.name}\`.\n- *Les permissions qui la modification du serveur à été retirées pour tous les rôles du serveur.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
      }
      if (level === 'wl') {
  const embed = new ContainerBuilder()
  .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ## 🛡️ Naya Shield - Modification du serveur`))
  .addSeparatorComponents(separateur)
  .addTextDisplayComponents( new TextDisplayBuilder().setContent(`\`Auteur:\` <@${executor.id}> (Membre de la whitelist) à modifié le serveur  \`${newGuild.name}\` alors que celui-ci n'a aucune permission sur le bot.\n- *Les permissions qui permet la modification du serveur à été retirées pour tous les rôles du serveur.*`))
  .addActionRowComponents(row)
  .addSeparatorComponents(separateur)
    await client.channels.cache.get( await db.get('logschannel')).send({ components: [embed], flags:MessageFlags.IsComponentsV2 });
  
      }
    }

  } }
const fs = require('fs')
const path = require('path')
const { PermissionFlagsBits } = require('discord.js')

const removedPermsPath = path.join(__dirname, '../data/removedPerms.json')
const roleperm = path.join(__dirname, '../data/roleperm.json')
const guildperm = path.join(__dirname, '../data/guildperm.json')
const banperm = path.join(__dirname, '../data/banperm.json')
const webhooks = path.join(__dirname, '../data/webhook.json')
const adminPath = path.join(__dirname, '../data/admins.json')
const kick = path.join(__dirname, '../data/kickperm.json')
const vocal = path.join(__dirname, '../data/vocal.json')

async function retirerAdmin(role, removedAdmins) {
  if (role.permissions.has(PermissionFlagsBits.Administrator)) {
    try {
      const newPerms = role.permissions.remove(PermissionFlagsBits.Administrator)
      await role.setPermissions(newPerms)
      removedAdmins.push(role.id)
      console.log(`🚫 Retrait "Administrateur" de ${role.name}`)
    } catch (err) {
      console.error(`Erreur sur ${role.name} (Admin):`, err.message)
    }
  }
}

async function retirerPermissions(channel) {
  if (!channel || !channel.guild) return
  const removedRoles = []
  const removedAdmins = []
  for (const role of channel.guild.roles.cache.values()) {
    if (role.managed || role.id === channel.guild.id) continue
    if (role.permissions.has(PermissionFlagsBits.ManageChannels)) {
      try {
        const newPerms = role.permissions.remove(PermissionFlagsBits.ManageChannels)
        await role.setPermissions(newPerms)
        removedRoles.push(role.id)
        console.log(`❌ Retrait "Gérer les salons" de ${role.name}`)
      } catch (err) {
        console.error(`Erreur sur ${role.name}:`, err.message)
      }
    }
    await retirerAdmin(role, removedAdmins)
  }
  fs.writeFileSync(removedPermsPath, JSON.stringify(removedRoles, null, 2))
  fs.writeFileSync(adminPath, JSON.stringify(removedAdmins, null, 2))
}

async function retirerPermissionsRole(channel) {
  if (!channel || !channel.guild) return
  const removedRoles = []
  const removedAdmins = []
  for (const role of channel.guild.roles.cache.values()) {
    if (role.managed || role.id === channel.guild.id) continue
    if (role.permissions.has(PermissionFlagsBits.ManageRoles)) {
      try {
        const newPerms = role.permissions.remove(PermissionFlagsBits.ManageRoles)
        await role.setPermissions(newPerms)
        removedRoles.push(role.id)
        console.log(`❌ Retrait "Gérer les rôles" de ${role.name}`)
      } catch (err) {
        console.error(`Erreur sur ${role.name}:`, err.message)
      }
    }
    await retirerAdmin(role, removedAdmins)
  }
  fs.writeFileSync(roleperm, JSON.stringify(removedRoles, null, 2))
  fs.writeFileSync(adminPath, JSON.stringify(removedAdmins, null, 2))
}

async function retirerPermissionsGuild(channel) {
  if (!channel || !channel.guild) return
  const removedRoles = []
  const removedAdmins = []
  for (const role of channel.guild.roles.cache.values()) {
    if (role.managed || role.id === channel.guild.id) continue
    if (role.permissions.has(PermissionFlagsBits.ManageGuild)) {
      try {
        const newPerms = role.permissions.remove(PermissionFlagsBits.ManageGuild)
        await role.setPermissions(newPerms)
        removedRoles.push(role.id)
        console.log(`❌ Retrait "Gérer le serveur" de ${role.name}`)
      } catch (err) {
        console.error(`Erreur sur ${role.name}:`, err.message)
      }
    }
    await retirerAdmin(role, removedAdmins)
  }
  fs.writeFileSync(guildperm, JSON.stringify(removedRoles, null, 2))
  fs.writeFileSync(adminPath, JSON.stringify(removedAdmins, null, 2))
}

async function retirerPermissionsBan(channel) {
  if (!channel || !channel.guild) return
  const removedRoles = []
  const removedAdmins = []
  for (const role of channel.guild.roles.cache.values()) {
    if (role.managed || role.id === channel.guild.id) continue
    if (role.permissions.has(PermissionFlagsBits.BanMembers)) {
      try {
        const newPerms = role.permissions.remove(PermissionFlagsBits.BanMembers)
        await role.setPermissions(newPerms)
        removedRoles.push(role.id)
        console.log(`❌ Retrait "Bannir des membres" de ${role.name}`)
      } catch (err) {
        console.error(`Erreur sur ${role.name}:`, err.message)
      }
    }
    await retirerAdmin(role, removedAdmins)
  }
  fs.writeFileSync(banperm, JSON.stringify(removedRoles, null, 2))
  fs.writeFileSync(adminPath, JSON.stringify(removedAdmins, null, 2))
}

async function retirerPermissionsWebhook(channel) {
  if (!channel || !channel.guild) return
  const removedRoles = []
  const removedAdmins = []
  for (const role of channel.guild.roles.cache.values()) {
    if (role.managed || role.id === channel.guild.id) continue
    if (role.permissions.has(PermissionFlagsBits.ManageWebhooks)) {
      try {
        const newPerms = role.permissions.remove(PermissionFlagsBits.ManageWebhooks)
        await role.setPermissions(newPerms)
        removedRoles.push(role.id)
        console.log(`❌ Retrait "Gérer les Webhooks" de ${role.name}`)
      } catch (err) {
        console.error(`Erreur sur ${role.name}:`, err.message)
      }
    }
    await retirerAdmin(role, removedAdmins)
  }
  fs.writeFileSync(webhooks, JSON.stringify(removedRoles, null, 2))
  fs.writeFileSync(adminPath, JSON.stringify(removedAdmins, null, 2))
}

async function retirerPermissionsAdmin(channel) {
  if (!channel || !channel.guild) return
  const removedRoles = []
  for (const role of channel.guild.roles.cache.values()) {
    if (role.managed || role.id === channel.guild.id) continue
    if (role.permissions.has(PermissionFlagsBits.Administrator)) {
      try {
        const newPerms = role.permissions.remove(PermissionFlagsBits.Administrator)
        await role.setPermissions(newPerms)
        removedRoles.push(role.id)
        console.log(`🚫 Retrait "Administrateur" de ${role.name}`)
      } catch (err) {
        console.error(`Erreur sur ${role.name}:`, err.message)
      }
    }
  }
  fs.writeFileSync(adminPath, JSON.stringify(removedRoles, null, 2))
}

async function retirerPermissionsKick(channel) {
  if (!channel || !channel.guild) return
  const removedRoles = []
  const removedAdmins = []
  for (const role of channel.guild.roles.cache.values()) {
    if (role.managed || role.id === channel.guild.id) continue
    if (role.permissions.has(PermissionFlagsBits.KickMembers)) {
      try {
        const newPerms = role.permissions.remove(PermissionFlagsBits.KickMembers)
        await role.setPermissions(newPerms)
        removedRoles.push(role.id)
        console.log(`❌ Retrait "Expulser des membres" de ${role.name}`)
      } catch (err) {
        console.error(`Erreur sur ${role.name}:`, err.message)
      }
    }
    await retirerAdmin(role, removedAdmins)
  }
  fs.writeFileSync(kick, JSON.stringify(removedRoles, null, 2))
  fs.writeFileSync(adminPath, JSON.stringify(removedAdmins, null, 2))
}

async function retirerPermissionsVocal(channel) {
  if (!channel || !channel.guild) return
  const removedRoles = []
  for (const role of channel.guild.roles.cache.values()) {
    if (role.managed || role.id === channel.guild.id) continue
    if (role.permissions.has(PermissionFlagsBits.Connect)) {
      try {
        const newPerms = role.permissions.remove(PermissionFlagsBits.Connect)
        await role.setPermissions(newPerms)
        removedRoles.push(role.id)
        console.log(`🔇 Retrait "Connexion vocale" de ${role.name}`)
      } catch (err) {
        console.error(`Erreur sur ${role.name}:`, err.message)
      }
    }
  }
  fs.writeFileSync(vocal, JSON.stringify(removedRoles, null, 2))
}

module.exports = {
  retirerPermissions,
  retirerPermissionsAdmin,
  retirerPermissionsVocal,
  retirerPermissionsRole,
  retirerPermissionsGuild,
  retirerPermissionsBan,
  retirerPermissionsKick,
  retirerPermissionsWebhook
}

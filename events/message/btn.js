const fs = require('fs');
const path = require('path');
const { PermissionFlagsBits } = require('discord.js');

const paths = {
  ban: path.join(__dirname, '../../data/banperm.json'),
  vocal: path.join(__dirname, '../../data/vocal.json'),
  admin: path.join(__dirname, '../../data/admins.json'),
  kick: path.join(__dirname, '../../data/kickperm.json'),
  guild: path.join(__dirname, '../../data/guildperm.json'),
  webhook: path.join(__dirname, '../../data/webhook.json'),
  role: path.join(__dirname, '../../data/roleperm.json'),
  removed: path.join(__dirname, '../../data/removedPerms.json'),
};

const config = {
  reactiver_perms_ban: { file: paths.ban, perm: PermissionFlagsBits.BanMembers, name: 'Bannir des membres' },
  reactiver_perms_vocal: { file: paths.vocal, perm: PermissionFlagsBits.Connect, name: 'Déconnecter des membres' },
  reactiver_perms_bot: { file: paths.admin, perm: PermissionFlagsBits.Administrator, name: 'Administrateur' },
  reactiver_perms_kick: { file: paths.kick, perm: PermissionFlagsBits.KickMembers, name: 'Expulser des membres' },
  reactiver_perms_guild: { file: paths.guild, perm: PermissionFlagsBits.ManageGuild, name: 'Gérer le serveur' },
  reactiver_perms_webhook: { file: paths.webhook, perm: PermissionFlagsBits.ManageWebhooks, name: 'Gérer les webhooks' },
  reactiver_perms_role: { file: paths.role, perm: PermissionFlagsBits.ManageRoles, name: 'Gérer les rôles' },
  reactiver_perms: { file: paths.removed, perm: PermissionFlagsBits.ManageChannels, name: 'Gérer les salons' },
};

module.exports = {
  name: 'interactionCreate',
  async execute(interaction) {
    if (!interaction.isButton() || !interaction.guild) return;

    const cfg = config[interaction.customId];
    if (!cfg) return;

    const filePath = cfg.file;
    const permName = cfg.name;
    const permFlag = cfg.perm;
for (const [key, file] of Object.entries(paths)) {
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify([], null, 2));
    console.log(`📁 Fichier manquant créé : ${path.basename(file)}`);
  }
}

    if (!fs.existsSync(filePath)) {
      return interaction.reply({ content: `Une erreur est survenue.`, ephemeral: true });
    }

    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    if (!Array.isArray(data) || !data.length) {
      return interaction.reply({ content: `> Aucun rôle à réactiver pour ${permName}.`, ephemeral: true });
    }

    const restoredRoles = [];
    const notFound = [];

    for (const roleId of data) {
      const role = interaction.guild.roles.cache.get(roleId);
      if (!role) {
        notFound.push(roleId);
        continue;
      }

      try {
        const newPerms = role.permissions.add(permFlag);
        await role.setPermissions(newPerms);
        restoredRoles.push(role.name);
        console.log(`✅ Permission "${permName}" restaurée pour ${role.name}`);
      } catch (err) {
        console.error(`Erreur sur ${role.name}:`, err.message);
      }
    }

    await interaction.reply({
      content: `> Permission réactivée.`,
      ephemeral: true
    });
  }
};

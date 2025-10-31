const { prefix } = require('../../config.json');

module.exports = {
  name: 'messageCreate',
  async execute(message, client) {

   

    if (message.author.bot || !message.guild) return;

    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = client.prefixCommands.get(commandName);
    if (!command) return;

    try {
      await command.execute(message, args);
    } catch (error) {
      console.error(`Erreur dans la commande ${commandName}:`, error);
      message.reply('❌ Une erreur est survenue en exécutant cette commande.');
    }
  }
};

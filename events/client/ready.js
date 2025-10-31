module.exports = {
  name: 'clientReady',
  once: true,
  execute(client) {
    console.log(`✅ Connecté en tant que ${client.user.tag}`);
    client.user.setStatus('dnd')
    client.user.setPresence({
    status: 'dnd',
    activities: [
      {
        name: 'discord.gg/naya',
        type: 3 
      }
    ]
  });
  },
};

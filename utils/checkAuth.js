const fs = require('fs');
const path = require('path');
const authPath = path.join(__dirname, '../data/auth.json');

function getAuthLevel(userId) {
  if (!fs.existsSync(authPath)) return 'none';

  const auth = JSON.parse(fs.readFileSync(authPath, 'utf8'));

  if (auth.sys.includes(userId)) return 'sys';
  if (auth.owners.includes(userId)) return 'owner';
  if (auth.wl.includes(userId)) return 'wl';

  return 'none';
}

function hasLevel(userId, requiredLevel) {
  const levels = ['none', 'wl', 'owner', 'sys'];
  const userLevel = getAuthLevel(userId);
  return levels.indexOf(userLevel) >= levels.indexOf(requiredLevel);
}

module.exports = { getAuthLevel, hasLevel };

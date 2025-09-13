import { REST, Routes } from '@discordjs/rest';
import { env } from './env.js';
import { loadCommands } from './framework/commandLoader.js';

async function main() {
  const rest = new REST({ version: '10' }).setToken(env.DISCORD_TOKEN);
  const commands = loadCommands().map(c => c.data.toJSON());

  if (env.DISCORD_GUILD_ID) {
    console.log('Registering guild commands…');
    await rest.put(Routes.applicationGuildCommands(env.DISCORD_CLIENT_ID, env.DISCORD_GUILD_ID), { body: commands });
  } else {
    console.log('Registering global commands…');
    await rest.put(Routes.applicationCommands(env.DISCORD_CLIENT_ID), { body: commands });
  }
  console.log('Done.');
}

main().catch(err => { console.error(err); process.exit(1); });
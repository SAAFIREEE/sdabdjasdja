import { Client, GatewayIntentBits, Partials, Collection } from 'discord.js';
import { env } from './env.js';
import { loadCommands } from './framework/commandLoader.js';
import { createDisTube } from './music/distube.js';
import { log } from './framework/logger.js';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMembers
  ],
  partials: [Partials.Channel]
}) as any;

client.commands = new Collection();
const commands = loadCommands();
for (const c of commands) client.commands.set(c.data.name, c);

client.once('ready', () => {
  log.info(`Logged in as ${client.user?.tag}`);
});

client.distube = createDisTube(client);

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  const cmd = client.commands.get(interaction.commandName);
  if (!cmd) return;
  try { await cmd.execute(client, interaction as any); }
  catch (err) {
    log.error(err);
    if (interaction.deferred || interaction.replied) {
      await interaction.editReply('❌ Command failed.');
    } else {
      await interaction.reply({ content: '❌ Command failed.', ephemeral: true });
    }
  }
});

client.login(env.DISCORD_TOKEN);
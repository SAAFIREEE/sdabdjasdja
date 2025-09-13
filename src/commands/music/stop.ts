import { SlashCommandBuilder } from 'discord.js';
import type { SlashCommand } from '../../framework/types.js';

export default {
  data: new SlashCommandBuilder().setName('stop').setDescription('Stop playback and leave'),
  async execute(client, interaction) {
    const distube = (client as any).distube;
    const queue = distube.getQueue(interaction);
    if (!queue) return interaction.reply({ content: 'Nothing to stop.', ephemeral: true });
    queue.stop();
    return interaction.reply('🛑 Stopped & cleared queue.');
  }
} satisfies SlashCommand;
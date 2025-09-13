import { SlashCommandBuilder } from 'discord.js';
import type { SlashCommand } from '../../framework/types.js';

export default {
  data: new SlashCommandBuilder().setName('resume').setDescription('Resume playback'),
  async execute(client, interaction) {
    const distube = (client as any).distube;
    const queue = distube.getQueue(interaction);
    if (!queue) return interaction.reply({ content: 'Nothing is paused.', ephemeral: true });
    queue.resume();
    return interaction.reply('▶️ Resumed.');
  }
} satisfies SlashCommand;
import { SlashCommandBuilder } from 'discord.js';
import type { SlashCommand } from '../../framework/types.js';

export default {
  data: new SlashCommandBuilder().setName('pause').setDescription('Pause the current song'),
  async execute(client, interaction) {
    const distube = (client as any).distube;
    const queue = distube.getQueue(interaction);
    if (!queue) return interaction.reply({ content: 'Nothing is playing.', ephemeral: true });
    queue.pause();
    return interaction.reply('⏸️ Paused.');
  }
} satisfies SlashCommand;
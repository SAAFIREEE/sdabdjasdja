import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import type { SlashCommand } from '../../framework/types.js';

export default {
  data: new SlashCommandBuilder().setName('queue').setDescription('Show the current queue'),
  async execute(client, interaction) {
    const distube = (client as any).distube;
    const queue = distube.getQueue(interaction);
    if (!queue) return interaction.reply({ content: 'Queue is empty.', ephemeral: true });

    const lines = queue.songs.slice(0, 10).map((s: any, i: number) => `${i === 0 ? '▶️' : `${i}.`} ${s.name} (${s.formattedDuration})`);
    const embed = new EmbedBuilder().setTitle('🎶 Queue').setDescription(lines.join('\n'));
    return interaction.reply({ embeds: [embed] });
  }
} satisfies SlashCommand;
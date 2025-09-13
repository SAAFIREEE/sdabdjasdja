import { SlashCommandBuilder } from 'discord.js';
import type { SlashCommand } from '../../framework/types.js';
import { generateImage } from '../../ai/provider.js';

export default {
  data: new SlashCommandBuilder().setName('imagine').setDescription('Generate an image with AI').addStringOption(o => o.setName('prompt').setDescription('Describe your image').setRequired(true)),
  async execute(client, interaction) {
    const prompt = interaction.options.getString('prompt', true);
    await interaction.deferReply();
    const url = await generateImage(prompt);
    await interaction.editReply({ content: `**Prompt:** ${prompt}\n${url}` });
  }
} satisfies SlashCommand;
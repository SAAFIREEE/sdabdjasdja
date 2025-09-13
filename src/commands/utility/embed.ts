import { ActionRowBuilder, ModalBuilder, SlashCommandBuilder, TextInputBuilder, TextInputStyle, EmbedBuilder } from 'discord.js';
import type { SlashCommand } from '../../framework/types.js';

export default {
  data: new SlashCommandBuilder().setName('embed').setDescription('Create a custom embed').addSubcommand(s => s.setName('create').setDescription('Open embed builder')),
  async execute(client, interaction) {
    const sub = interaction.options.getSubcommand();
    if (sub !== 'create') return interaction.reply({ content: 'Unknown subcommand', ephemeral: true });

    const modal = new ModalBuilder().setCustomId('embedCreate').setTitle('Embed Builder');
    const title = new TextInputBuilder().setCustomId('title').setLabel('Title').setStyle(TextInputStyle.Short);
    const desc = new TextInputBuilder().setCustomId('desc').setLabel('Description').setStyle(TextInputStyle.Paragraph);
    modal.addComponents(new ActionRowBuilder<TextInputBuilder>().addComponents(title), new ActionRowBuilder<TextInputBuilder>().addComponents(desc));
    await interaction.showModal(modal);

    const submission = await interaction.awaitModalSubmit({ time: 60_000, filter: i => i.customId === 'embedCreate' && i.user.id === interaction.user.id }).catch(() => null);
    if (!submission) return;

    const embed = new EmbedBuilder().setTitle(submission.fields.getTextInputValue('title')).setDescription(submission.fields.getTextInputValue('desc'));
    await submission.reply({ embeds: [embed] });
  }
} satisfies SlashCommand;
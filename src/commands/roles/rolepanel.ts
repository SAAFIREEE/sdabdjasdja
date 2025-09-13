import { SlashCommandBuilder, ActionRowBuilder, StringSelectMenuBuilder, PermissionFlagsBits, ComponentType } from 'discord.js';
import { prisma } from '../../db/client.js';
import type { SlashCommand } from '../../framework/types.js';

export default {
  data: new SlashCommandBuilder()
    .setName('rolepanel')
    .setDescription('Create a reaction-roles panel')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles)
    .addStringOption(o => o.setName('title').setDescription('Panel title').setRequired(true))
    .addStringOption(o => o.setName('options').setDescription('Comma list: Label:RoleID').setRequired(true)),
  async execute(client, interaction) {
    const title = interaction.options.getString('title', true);
    const raw = interaction.options.getString('options', true);
    const parts = raw.split(',').map(x => x.trim());

    const opts = parts.map(p => {
      const [label, roleId] = p.split(':').map(s => s.trim());
      return { label, value: roleId, description: `Toggle ${label}` };
    });

    const menu = new StringSelectMenuBuilder().setCustomId('rolepanel').setPlaceholder('Select roles').setMinValues(0).setMaxValues(opts.length).addOptions(opts as any);
    const row = new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(menu);
    const msg = await interaction.reply({ content: `**${title}**`, components: [row], fetchReply: true });

    await prisma.rolePanel.create({
      data: {
        guildId: interaction.guildId!,
        channelId: msg.channelId,
        messageId: msg.id,
        title,
        options: JSON.stringify(opts)
      }
    });

    const collector = msg.createMessageComponentCollector({ componentType: ComponentType.StringSelect, time: 1000 * 60 * 60 * 24 * 7 });
    collector.on('collect', async i => {
      if (i.customId !== 'rolepanel') return;
      const guild = await i.guild?.fetch();
      const member = await guild?.members.fetch(i.user.id);
      if (!member) return i.reply({ content: 'Member not found', ephemeral: true });

      const toToggle = i.values;
      const current = new Set(member.roles.cache.keys());
      for (const opt of opts) {
        if (toToggle.includes((opt as any).value)) {
          if (current.has((opt as any).value)) await member.roles.remove((opt as any).value).catch(() => {});
          else await member.roles.add((opt as any).value).catch(() => {});
        }
      }
      await i.reply({ content: 'Roles updated!', ephemeral: true });
    });
  }
} satisfies SlashCommand;
import { SlashCommandBuilder, GuildMember, ChannelType } from 'discord.js';
import type { SlashCommand } from '../../framework/types.js';

export default {
  data: new SlashCommandBuilder()
    .setName('play')
    .setDescription('Play a song by search or URL')
    .addStringOption(o => o.setName('query').setDescription('Search terms or URL').setRequired(true)),
  async execute(client, interaction) {
    await interaction.deferReply();
    const query = interaction.options.getString('query', true);

    const member = interaction.member as GuildMember;
    const vc = member.voice.channel;
    if (!vc || vc.type !== ChannelType.GuildVoice) {
      return interaction.editReply('Join a voice channel first.');
    }

    const distube = (client as any).distube;
    await distube.play(vc, query, { textChannel: interaction.channel, member });
    await interaction.editReply('🔎 Searching…');
  }
} satisfies SlashCommand;
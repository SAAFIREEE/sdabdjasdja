import { ChatInputCommandInteraction, Client, SlashCommandBuilder } from 'discord.js';

export type SlashCommand = {
  data: SlashCommandBuilder;
  execute: (client: Client, interaction: ChatInputCommandInteraction) => Promise<void>;
};
import { DisTube } from 'distube';
import { YtDlpPlugin } from '@distube/yt-dlp';
import { SpotifyPlugin } from '@distube/spotify';
import type { Client } from 'discord.js';

export function createDisTube(client: Client) {
  const distube = new DisTube(client, {
    emitNewSongOnly: true,
    leaveOnStop: true,
    leaveOnEmpty: true,
    nsfw: false,
    plugins: [new YtDlpPlugin(), new SpotifyPlugin()]
  });

  distube.on('playSong', (queue, song) => {
    const { EmbedBuilder } = require('discord.js');
    const embed = new EmbedBuilder()
      .setTitle('▶️ Now Playing')
      .setDescription(`[${song.name}](${song.url})`)
      .addFields(
        { name: 'Duration', value: song.formattedDuration || 'N/A', inline: true },
        { name: 'Requested by', value: `${song.user}`, inline: true }
      );
    queue.textChannel?.send({ embeds: [embed] }).catch(() => {});
  });

  distube.on('addSong', (queue, song) => {
    const { EmbedBuilder } = require('discord.js');
    const embed = new EmbedBuilder()
      .setTitle('➕ Added to Queue')
      .setDescription(`[${song.name}](${song.url})`)
      .addFields({ name: 'Position', value: String(queue.songs.length), inline: true });
    queue.textChannel?.send({ embeds: [embed] }).catch(() => {});
  });

  distube.on('error', (channel, err) => {
    channel?.send(`❌ Error: ${String(err).slice(0, 1900)}`);
  });

  return distube;
}
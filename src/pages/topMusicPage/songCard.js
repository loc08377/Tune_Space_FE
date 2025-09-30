import React from "react";
import "./styleTop100.css"

const getRankColor = (rank) => {
  if (rank === 1) return "rank-red";
  if (rank === 2) return "rank-purple";
  if (rank === 3) return "rank-yellow";
  return "rank-default";
};

const SongCard = ({ song }) => {
  return (
    <div className="song-card">
      <div className="song-left">
        <div className={`song-rank ${getRankColor(song.rank)}`}>
          {song.rank}
        </div>
        <img src={song.cover} alt={song.title} className="song-thumbnail" />
        <div className="song-info">
          <div className="song-title">{song.title}</div>
          <div className="song-artist">{song.artist}</div>
        </div>
      </div>
      <div className="song-duration">{song.duration}</div>
    </div>
  );
};

export default SongCard;

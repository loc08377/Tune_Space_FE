import React, { useState, useEffect } from "react";
import MusicCard from "./musicCard";
import LongCard from "../../../card/longCard/longCard";
import { useSelector } from "react-redux";
import { useChangeMusic } from "../../../../hooks/useChangeMusic";
import { useNavigate } from "react-router-dom";

export function SongList({ data }) {
  const { isPlaying, curSongId } = useSelector((state) => state.music);
  const { changeSong, updateListMusicCurrent } = useChangeMusic();
  const navigate = useNavigate();

  const handleClickItemMusic = (item) => {
    updateListMusicCurrent(data);
    changeSong(item.id);
  };

  const detailMusic = (item) => {
    navigate(`/album/${item}/single`);
  };

  return (
    <div className="tw-w-full md:tw-col-span-4 tw-flex tw-flex-col tw-items-center tw-justify-center tw-gap-6  tw-bg-white/[0.03] tw-backdrop-blur-sm tw-rounded-xl tw-p-6">
      {data.slice(0, 3).map((item) => (
        <LongCard
          key={item.id}
          transFrom={
            isPlaying && item.id === curSongId
              ? "tw-animate-rotate-center tw-rounded-full"
              : "tw-rounded-xl"
          }
          vipSong={item.vipSong}
          songId={item.id}
          nameSong={item.name}
          nameArtist={item.nameArtistSong}
          image={item.avatar}
          handleClickItemMusic={(e) => {
            e.stopPropagation();
            handleClickItemMusic(item);
          }}
          onClickDetailMusic={(e) => {
            e.stopPropagation();
            detailMusic(item.id);
          }}
        />
      ))}
    </div>
  );
}

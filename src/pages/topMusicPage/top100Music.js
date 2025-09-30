import React, { useEffect, useState } from "react";
import "./styleTop100.css";
import SongList from "../../components/SongList/songList";
import SongListBlock from "../../components/SongListBlock/songListBlock";
import { useSelector } from "react-redux";
import { useChangeMusic } from "../../hooks/useChangeMusic";
import RequestApi from "../../service/requestAPI/requestAPI";
import SongListArtist from "../detailArtist/songListArtist";

const Top100Music = () => {
  const [data, setData] = useState();
  const { changeSong, updateListMusicCurrent } = useChangeMusic();

  useEffect(() => {
    const fetch = async () => {
      const response = await RequestApi({ pathParams: "bxhMusicNewReleased" });
      setData(response.data);
    };
    fetch();
  }, []);

  const { curSongId } = useSelector((state) => state.music);

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleClickItemMusic = (song) => {
    updateListMusicCurrent(data);
    changeSong(song.id);
  };

  return (
    <div
      className={`${
        isMobile
          ? "container-fluid tw-mt-5 tw-bg-slate-500/[0.03] tw-backdrop-blur-sm tw-rounded-xl"
          : "top100-container tw-bg-slate-500/[0.03] tw-backdrop-blur-sm tw-rounded-xl"
      }`}
    >
      <h1 className={`${isMobile ? "tw-font-bold" : "top100-title"}`}>
        BXH Nhạc Mới
      </h1>
      <div className="top100-list ">
        {data && !isMobile ? (
          <SongListArtist dataSongs={data} history={true} isRankSong={true} />
        ) : data ? (
          <SongListBlock
            isRankSong={true}
            isMobile={isMobile}
            items={data}
            currentSongId={curSongId}
            onItemClick={(song) => handleClickItemMusic(song)}
            library={false}
          />
        ) : null}
      </div>
    </div>
  );
};

export default Top100Music;

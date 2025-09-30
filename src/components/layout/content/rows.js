import LongCard from "../../../components/card/longCard/longCard";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useChangeMusic } from "../../../hooks/useChangeMusic";
import * as actions from "../../../store/actions/actionsHome";
import { useEffect, useState } from "react";
import { useRef } from "react";

function Rows({ data, classname }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { changeSong, updateListMusicCurrent } = useChangeMusic();
  const { isPlaying, curSongId } = useSelector((state) => state.music);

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

  const handleClickItemMusic = async (item) => {
    dispatch(actions.setUserInteracted(true));
    updateListMusicCurrent(data);
    changeSong(item.id);

    // if (isMobile && audio.current) {
    //   try {
    //     const url = await fetchAudioUrl(item.id); // gọi API lấy url nhạc
    //     toast.success(url.url)
    //     audio.current.src = url.url;
    //     await audio.current.play(); // phát ngay lúc click
    //   } catch (err) {
    //     console.log("Mobile autoplay blocked:", err);
    //   }
    // }
  };

  const detailMusic = (item) => {
    navigate(`/album/${item}/single`);
  };

  return (
    <div className={`list ${classname}`}>
      <div className="row g-2 select-none">
        {data.slice(0, 9).map((item, index) => (
          <div className="col-md-4 col-sm-6" key={index}>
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
          </div>
        ))}
      </div>
    </div>
  );
}

export default Rows;

import { useEffect, useRef, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./style.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import RequestApi from "../../../service/requestAPI/requestAPI";
import { useChangeMusic } from "../../../hooks/useChangeMusic";
import CartCarousell from "./cartCarousell";
import { useSelector } from "react-redux";

function MusicCarouuselLayout() {
  const [songs, setSongs] = useState([]);
  const { curSongId, isPlaying } = useSelector((state) => state.music);
  const { changeSong, updateListMusicCurrent } = useChangeMusic();
  const swiperRef = useRef();

  useEffect(() => {
    const fetch = async () => {
      const response = await RequestApi({ pathParams: "bxhMusicNewReleased" });
      setSongs(response.data);
    };
    fetch();
  }, []);

  const handlClickMusic = (id) => {
    const song = songs.find((item) => item.id === id);
    updateListMusicCurrent([song]);
    changeSong(id);
  };

  useEffect(() => {
    const swiperInstance = swiperRef.current?.swiper;
    if (!swiperInstance) return;

    if (isPlaying) swiperInstance.autoplay.stop();
    else swiperInstance.autoplay.start();
  }, [isPlaying]);

  return (
    <div className="select-none wrapper-custom">
      <Swiper
        ref={swiperRef}
        grabCursor={true}
        centeredSlides={false}
        loop={songs.length > 4}
        spaceBetween={10}
        pagination={{
          el: ".swiper-pagination",
          clickable: true,
        }}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
          clickable: true,
        }}
        autoplay={{
          delay: 10000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          320: { slidesPerView: 1.2, spaceBetween: 10 },
          480: { slidesPerView: 1.5, spaceBetween: 12 },
          640: { slidesPerView: 2, spaceBetween: 15 },
          768: { slidesPerView: 3, spaceBetween: 20 },
          1024: { slidesPerView: 4, spaceBetween: 25 },
        }}
        modules={[Pagination, Navigation, Autoplay]}
      >
        {songs.map((song, index) => (
          <SwiperSlide key={index}>
            <CartCarousell
              avatar={song.avatar}
              name={song.name}
              nameArtistSong={song.nameArtistSong}
              viewCount={song.viewCount}
              index={index}
              createdAt={song.createdAt}
              isCurrentSongPlaying={isPlaying && curSongId === song.id}
              handlClickMusic={(e) => {
                e.stopPropagation();
                handlClickMusic(song.id);
              }}
              songId={song.id}
              songVip={song.vipSong}
            />
          </SwiperSlide>
        ))}

        {/* NAVIGATION */}
        <div className="custom-navigation">
          <div className="swiper-button-prev"></div>
          <div className="swiper-button-next"></div>
        </div>
      </Swiper>
    </div>
  );
}

export default MusicCarouuselLayout;

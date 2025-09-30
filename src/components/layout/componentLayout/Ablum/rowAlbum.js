// import "./rowArtist.css";
import { useEffect, useRef, useState } from "react";
import AlbumCard from "./albumCart";
import RequestApi from "../../../../service/requestAPI/requestAPI";
import { useSelector } from "react-redux";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { useChangeMusic } from "../../../../hooks/useChangeMusic";
import { useNavigate } from "react-router-dom";

function RowAlbum() {
  const navigate = useNavigate();

  const [albumHot, setAlbumHot] = useState([]);
  const swiperRef = useRef();
  const { curSongId, isPlaying } = useSelector((state) => state.music);

  useEffect(() => {
    const swiperInstance = swiperRef.current?.swiper;
    if (!swiperInstance) return;

    if (isPlaying) {
      swiperInstance.autoplay.stop();
    } else {
      swiperInstance.autoplay.start();
    }
  }, [isPlaying]);

  useEffect(() => {
    const fetData = async () => {
      try {
        const response = await RequestApi({
          pathParams: `/albumAll`,
        });
        setAlbumHot(response.data);
      } catch (error) {
        console.error("Lỗi khi gọi API albumHot:", error);
        return null;
      }
    };

    fetData();
  }, []);

  const { changeSong, updateListMusicCurrent } = useChangeMusic();

  const lastAlbumId = useRef(null);
  const currentList = useRef([]);

  const handlClickAlbum = (idAlbum) => {
    const fetchData = async () => {
      try {
        const response = await RequestApi({
          pathParams: `/album/${idAlbum}`,
        });

        updateListMusicCurrent(response.data.listSong);
        currentList.current = response.data.listSong;
        lastAlbumId.current = idAlbum;

        if (response.data.listSong.length > 0) {
          changeSong(response.data.listSong[0].id);
        }
      } catch (error) {
        console.error("Lỗi khi gọi API RecommendUser:", error);
      }
    };

    if (idAlbum === lastAlbumId.current && currentList.current.length > 0) {
      changeSong(currentList.current[0].id);
    } else {
      fetchData();
    }
  };

  const handlDetailsAlbum = (idAlbum) => {
    navigate(`/album/${idAlbum}/album`);
  };

  return (
    <>
      <div>
        <Swiper
          ref={swiperRef}
          grabCursor={true}
          centeredSlides={false}
          loop={albumHot.length > 4}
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
            1340: { slidesPerView: 4, spaceBetween: 20 },
            1345: { slidesPerView: 5, spaceBetween: 25 },
          }}
          modules={[Pagination, Navigation, Autoplay]}
        >
          {albumHot.map((item, index) => (
            <SwiperSlide className="swiper-slide" key={index}>
              <div className="tw-grid tw-grid-cols-2 sm:tw-grid-cols-2 md:tw-grid-cols-3 lg:tw-grid-cols-4 xl:tw-grid-cols-5">
                <AlbumCard
                  handlClickAlbum={(e) => {
                    e.stopPropagation();
                    handlClickAlbum(item.id);
                  }}
                  handlDetailAlbum={(e) => {
                    e.stopPropagation();
                    handlDetailsAlbum(item.id);
                  }}
                  key={item.id}
                  image={item.coverImage}
                  nameAlbum={item.name}
                  nameCreator={item.nameCreator}
                  isCurrentSongPlaying={
                    isPlaying && item.ids?.includes(curSongId)
                  }
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}

export default RowAlbum;

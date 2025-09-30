import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import TopCard from "../../card/topCard/topCard";
import "./cssContent.css";
import RequestApi from "../../../service/requestAPI/requestAPI";
import * as actions from "../../../store/actions/actionsMusic";
import { isEqual } from "lodash";

function HotTracksCard() {
  const dispatch = useDispatch();

  const [top3NewMusic, setTop3Music] = useState([]);

  const { listMusicCurrent } = useSelector((state) => state.music);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await RequestApi({
          pathParams: `top3new`,
        });
        setTop3Music(response.data);
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu:", error);
      }
    };
    fetchData();
  }, []);

  const handleClickItemMusic = () => {
    const idList = top3NewMusic.map((song) => song.id);
    if (!isEqual(idList, listMusicCurrent)) {
      dispatch(actions.setListMusicCurrent(idList));
    }
  };

  return (
    <div className="tracks select-none">
      {/* Kiểm tra nếu có bài hát thì hiển thị */}
      {top3NewMusic && top3NewMusic.length > 0 ? (
        top3NewMusic.map((item, index) => (
          <TopCard
            key={index}
            id={item.id}
            image={item.avatar}
            nameSong={item.name}
            nameArtist={item.nameArtistSong}
            index={index}
            onClick={(e) => {
              handleClickItemMusic();
            }}
          />
        ))
      ) : (
        <p>Không có bài hát mới nhất!</p>
      )}
    </div>
  );
}

export default HotTracksCard;

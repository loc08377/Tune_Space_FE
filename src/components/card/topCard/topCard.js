import { useDispatch, useSelector } from "react-redux";
import "./topCard.css";

import icons from "../../../ultis/icons";
import * as actions from "../../../store/actions/actionsMusic";
import { useRef } from "react";
import { getUserInfoFromCookie } from "../../../ultis/authUntil";
import axios from "axios";

const { BsFillPlayFill, BsFillPauseFill } = icons;

function TopCard({ image, nameSong, nameArtist, index, id, onClick }) {
  
  const trackCardCss = `track_card ${index === 1 ? "middle_card" : ""}`;
  const nameArtistCSs = `artist ${index === 1 ? "nameArtist" : ""}`;
  const listenersCss = `listeners ${index === 1 ? "lisTeners" : ""}`;
  const userInfo = getUserInfoFromCookie();
  const { curSongId, isPlaying } = useSelector((state) => state.music);
  const dispatch = useDispatch();
  const timeoutRef = useRef(null); // để giữ thời gian đợi
  const listenCountedRef = useRef(false); // Kiểm tra đã tăng lượt nghe chưa
  const historySavedRef = useRef(false); // Kiểm tra đã lưu lịch sử chưa

  const getTokenFromCookie = () => {
    const match = document.cookie.match(new RegExp("(^| )token=([^;]+)"));
    if (match) return match[2];
    return null;
  };
  const saveHistory = async (songId) => {
    const token = getTokenFromCookie();
    if (!token || !userInfo?.id) {
      console.warn("Không có user");
      return;
    }

    try {
      const history = {
        userEntity: { id: userInfo.id },
        songEntity: { id: songId },
        createDate: new Date().toISOString(),
      };

      await axios.post("http://localhost:8080/user/history", history, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      console.log("Đã lưu lịch sử nghe nhạc");
    } catch (error) {
      console.error("Lỗi khi lưu lịch sử:", error);
    }
  };

  const handleClickItemMusic = () => {
    onClick();

    if (curSongId !== id) {
      listenCountedRef.current = false;
      historySavedRef.current = false;
    }

    dispatch(actions.setCurSongId(id));

    if (isPlaying && curSongId === id) {
      dispatch(actions.play(false));
      clearTimeout(timeoutRef.current);
    } else {
      dispatch(actions.play(true));
      clearTimeout(timeoutRef.current);

      // Lưu lịch sử nghe nhạc sau 7 giây
      if (!historySavedRef.current) {
        timeoutRef.current = setTimeout(() => {
          saveHistory(id);
          historySavedRef.current = true;
        }, 7000);
      }

      // Tăng lượt nghe bài hát sau 10 giây
      if (!listenCountedRef.current) {
        timeoutRef.current = setTimeout(async () => {
          try {
            const token = getTokenFromCookie();
            if (!token) return;

            await axios.put(
              `http://localhost:8080/luotnghe/${id}`,
              {},
              { headers: { Authorization: `Bearer ${token}` } }
            );
            listenCountedRef.current = true;
            console.log("Đã tăng lượt nghe cho bài hát:", id);
          } catch (error) {
            console.error("Lỗi khi tăng lượt nghe:", error);
          }
        }, 10000);
      }
    }
  };

  return (
    <div className={`${trackCardCss}`}>
      <div className="image_wrapper">
        <img
          className={`${index === 1 ? "image" : ""} `}
          src={image}
          alt="Sense Album Cover"
        />
        <span
          className="play_button p-2 border border-gray-700 cursor-pointer hover:text-emerald-500  rounded-full "
          onClick={handleClickItemMusic}
        >
          {isPlaying && id === curSongId ? (
            <BsFillPauseFill size={29} />
          ) : (
            <BsFillPlayFill size={29} />
          )}
        </span>
      </div>

      <h3 className={`${index === 1 ? "nameSong" : ""}`}>{nameSong}</h3>
      <p className={nameArtistCSs}>{nameArtist}</p>
      <p className={listenersCss}>🎧 136K Listeners</p>
    </div>
  );
}

export default TopCard;

import { useEffect, useState, memo } from "react";
import { BtnHeart } from "../../../components/ui/icon/icon";
import { useSelector } from "react-redux";
import "./controlLeft.scss";
import { fetchFavoriteUser } from "../../../service/api/apiService";

function ControlLeft() {
  const { currentSong } = useSelector((state) => state.music);

  const [inforMusic, setInforMuisc] = useState({});
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    if (currentSong) {
      setInforMuisc(currentSong);
    }
  }, [currentSong]);

  

  return (
    <div className="player_control_left">
      <div className="item_img">
        <img src={inforMusic.avatar} alt="aaa" />
      </div>
      <div className="media_content">
        <span className="item_title ">{inforMusic.name}</span>
        <h3 className="item_subtitle">{inforMusic.nameArtistSong}</h3>
      </div>
    </div>

  );
}

export default memo(ControlLeft);

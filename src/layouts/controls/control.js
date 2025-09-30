import { useState, useEffect, memo } from "react";
import ControRight from "./right/control-right";
import ControlCenter from "./center/control-center";
import ControlLeft from "./left/control-left";
import ListRecommend from "../../components/listRecommend/listRecommend";
import { BtnClose } from "../../components/ui/button/button";
import { useSelector, useDispatch } from "react-redux";
import * as actions from "../../store/actions/actionsMusic";
import "./control.scss";
import RequestApi from "../../service/requestAPI/requestAPI";
import { toast } from "react-toastify";

function Control({ setShowControlOrCloseControl }) {
  const dispatch = useDispatch();
  const { curSongId, isPlaying, listMusicCurrent } = useSelector(
    (state) => state.music
  );

  const [data, setData] = useState([]);
  
  const [isOpenListRecommend, setIsOpenListRecommend] = useState(
    localStorage.getItem("listRecommendActive") !== "false"
  );

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const response = await RequestApi({
          pathParams: `/listSongs/${listMusicCurrent}`,
        });
        const songs = response.data;

        setData(songs);
      } catch (error) {
        toast.error("Lỗi khi tải danh sách bài hát!");
      }
    };
    if (listMusicCurrent.length > 0) {
      fetchSongs();
    }
  }, [listMusicCurrent]);

  useEffect(() => {
    if (curSongId && data.length) {
      const song = data.find((item) => item.id === curSongId);
      song && dispatch(actions.setMusicControl(song));
    }
  }, [curSongId, data, dispatch]);

  useEffect(() => {
    localStorage.setItem("listRecommendActive", isOpenListRecommend);
  }, [isOpenListRecommend]);

  return (
    
    <div>
      <div className={`wrapper py-5`}>
        <ControlLeft />
        <ControlCenter data={data} />
        <ControRight  onClickBtnRecommed={() => setIsOpenListRecommend((prev) => !prev)}/>       
      </div>
      <div
        className={`wrapper-recommend px-3 ${
          isOpenListRecommend ? "wrapper-recommend-active" : ""
        }`}
      >
        <ListRecommend data={data} />
      </div>
    </div>
  );
}

export default memo(Control);

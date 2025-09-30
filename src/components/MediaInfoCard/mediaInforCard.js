import { useSelector, useDispatch } from "react-redux";
import Icons from "../../ultis/icons";
import * as actions from "../../store/actions/actionsMusic";
import { useChangeMusic } from "../../hooks/useChangeMusic";

const { BsFillPlayFill, BsFillPauseFill } = Icons;

function MediaInforCard({
  image,
  title,
  createDate,
  nameArtist,
  view,
  isPlaylist,
  dataSongs,
}) {
  const { isPlaying, curSongId } = useSelector((state) => state.music);
  const dispatch = useDispatch();
  const { changeSong, updateListMusicCurrent } = useChangeMusic();

  const handleTogglePlay = () => {
    let list = [];

    if (Array.isArray(dataSongs)) {
      list = dataSongs; // dataSongs đã là mảng
    } else if (dataSongs?.listSong) {
      list = dataSongs.listSong; // lấy listSong
    } else if (dataSongs?.id) {
      list = [dataSongs]; // 1 bài duy nhất -> wrap vào mảng
    }

    const firstSongId = list?.[0]?.id;
    console.log(firstSongId);
    if (!curSongId && firstSongId) {
      changeSong(firstSongId);
      updateListMusicCurrent(list); // luôn là array
    }

    dispatch(actions.play(!isPlaying));
  };

  return (
    <div>
      <img src={image} alt="ALT" className="album-cover mb-3" />
      <h4 className="fw-bold">{title}</h4>
      {isPlaylist ? "Tạo bởi: " : ""} {nameArtist}
      <p className="small-text">Lượt nghe: {view ? view : 11}</p>
      <button
        onClick={handleTogglePlay}
        className="tw-flex tw-items-center tw-gap-2 tw-bg-blue-600 hover:tw-bg-blue-700 tw-text-white tw-font-medium tw-px-6 tw-py-2 tw-rounded-full tw-shadow-md tw-transition tw-mx-auto"
      >
        {isPlaying ? (
          <>
            <BsFillPauseFill size={29} />
            <span>TẠM DỪNG</span>
          </>
        ) : (
          <>
            <BsFillPlayFill size={29} />
            <span>PHÁT TẤT CẢ</span>
          </>
        )}
      </button>
    </div>
  );
}

export default MediaInforCard;

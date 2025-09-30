import { useDispatch, useSelector } from "react-redux";
import Icons from "../../../../ultis/icons";
import Control from "../../componentsDefaultLayout/control";
import { useEffect, useState } from "react";
import * as actions from "../../../../store/actions/actionsHome";
import "./playBar.css"
const { IoHome } = Icons;

function PlayBar() {
  const { currentSong } = useSelector((state) => state.music);
  const [inforMusic, setInforMuisc] = useState({});

  useEffect(() => {
    if (currentSong) {
      setInforMuisc(currentSong);
    }
  }, [currentSong]);

  const dispatch = useDispatch();
  const handleOpenControl = (e) => {
    dispatch(actions.isControlMusicMobile(true));
  };

  return (
    <div className="tw-flex tw-bg-[#291d45] tw-rounded-lg tw-mx-2 tw-items-center content-playbar">
      <div className="-tw-translate-y-2 tw-translate-x-2 tw-mr-3">
        <img
          src={inforMusic.avatar}
          alt={inforMusic.name}
          className="tw-w-12 tw-h-12 tw-object-cover tw-rounded"
        />
      </div>

      <div className="tw-flex-1 tw-overflow-hidden tw-ml-1">
        <div className="tw-text-sm tw-font-semibold tw-whitespace-nowrap tw-overflow-hidden tw-text-ellipsis">
          {inforMusic.name}
        </div>
        <div className="tw-text-xs tw-text-gray-500 tw-whitespace-nowrap tw-overflow-hidden tw-text-ellipsis">
          {inforMusic.nameArtistSong}
        </div>
      </div>

      <div className="tw-mr-5">
        <IoHome
          onClick={(e) => {
            handleOpenControl(e);
          }}
        />
      </div>

      <Control isMobile={true} />
    </div>
  );
}

export default PlayBar;

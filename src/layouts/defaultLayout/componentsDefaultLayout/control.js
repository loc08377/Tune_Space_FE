import { useEffect } from "react";
import ControlLeft from "../../controls/left/control-left";
import { useDispatch, useSelector } from "react-redux";
import * as actions from "../../../store/actions/actionsMusic";
import ControlCenter from "../../controls/center/control-center";
import ControlRight from "../../controls/right/control-right";

function Control({ isMobile }) {
  const dispatch = useDispatch();

  const { curSongId, listMusicCurrent } = useSelector(
    (state) => state.music
  );

  useEffect(() => {
    if (curSongId && listMusicCurrent.length) {
      const song = listMusicCurrent.find((item) => item.id === curSongId);
      song && dispatch(actions.setMusicControl(song));
    }
  }, [curSongId, listMusicCurrent, dispatch]);

  return (
    <>
      {isMobile ? (
        <div>
          <ControlCenter isMoblie={true} />
        </div>
      ) : (
        <div
          id="player-footer"
          className="tw-fixed tw-bottom-0 tw-left-0 tw-right-0 dark:tw-bg-gray-800 tw-shadow-md tw-h-20 tw-flex tw-items-center tw-px-4 dark:tw-border-gray-700 tw-z-50s"
        >
          <div className="tw-flex tw-items-center tw-justify-between tw-w-full">
            <ControlLeft />
            <ControlCenter />
            <ControlRight />
          </div>
        </div>
      )}
    </>
  );
}

export default Control;

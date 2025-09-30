// hooks/useMusicControl.js
import { useDispatch, useSelector } from "react-redux";
import { useCallback } from "react";
import * as actions from "../store/actions/actionsMusic";
import { isEqual } from "lodash";

export const useChangeMusic = () => {
  const dispatch = useDispatch();

  const { isPlaying, curSongId, listIdMusicCurrent } = useSelector(
    (state) => state.music
  );

  const changeSong = useCallback((songId) => {
      if (songId === curSongId) {
        if (isPlaying) {
          dispatch(actions.play(false));
        } else {
          dispatch(actions.play(true));
        }
        return;
      }
      
      dispatch(actions.setCurSongId(songId));
      dispatch(actions.play(true));
    },
    [dispatch, isPlaying, curSongId]
  );

  const updateListMusicCurrent = useCallback(
    (listMusicUpdate) => {
      const idList = listMusicUpdate.map((song) => song.id);
      if (!isEqual(idList, listIdMusicCurrent)) {
        dispatch(actions.setListIdMusicCurrent(idList));
      }
    },
    [dispatch, listIdMusicCurrent]
  );

  return {
    changeSong,
    updateListMusicCurrent,
  };

};





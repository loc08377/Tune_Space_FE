import { useEffect, useRef } from "react";
import {
  saveCountListen,
  saveHistory,
} from "../service/ControlMusicService/MusicService";
import { useDispatch } from "react-redux";
import * as actions from "../store/actions/actionsMusic";

export const useListenHistory = (audioRef, currentSong) => {
  const listenTimeRef = useRef(0);
  const lastUpdateTimeRef = useRef(null);
  const historySavedRef = useRef(false);

  const dispatch = useDispatch();

  useEffect(() => {
    if (!audioRef.current || !currentSong?.id) return;

    listenTimeRef.current = 0;
    lastUpdateTimeRef.current = null;
    historySavedRef.current = false;

    const SaveHistory = () => {
      // dispatch(actions.setTimes(audioRef.current.currentTime));
      if (audioRef.current.paused || historySavedRef.current) return;
      const now = Date.now();
      if (lastUpdateTimeRef.current) {
        const delta = (now - lastUpdateTimeRef.current) / 1000;
        listenTimeRef.current += delta;
      }
      lastUpdateTimeRef.current = now;

      if (listenTimeRef.current >= 17 && !historySavedRef.current) {
        saveHistory(currentSong.id);
        saveCountListen(currentSong.id);
        historySavedRef.current = true;
      }
    };

    const handlePause = () => {
      lastUpdateTimeRef.current = null;
    };

    const handlePlay = () => {
      lastUpdateTimeRef.current = Date.now();
    };

    const audio = audioRef.current;

    audio.addEventListener("timeupdate", SaveHistory);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);
    return () => {
      audio.removeEventListener("timeupdate", SaveHistory);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
    };
  }, [audioRef, currentSong?.id]);
};

import React, {
  createContext,
  useContext,
  useRef,
  useState,
  useEffect,
} from "react";
import { fetchAudioUrl } from "../../service/api/apiService";
import { useDispatch, useSelector } from "react-redux";
import { handleCanPlayAudio } from "../../service/ControlMusicService/MusicService";
import useAudioPlayer from "../../hooks/useAudioPlayer";
import * as actions from "../../store/actions/actionsMusic";
import useAudioAdvertisement from "../../hooks/useAudioAdvertisement";
import { toast } from "react-toastify";
import { useListenHistory } from "../../hooks/useListenHistory";
import useMediaSession from "../../hooks/useMediaSession";

const AudioContext = createContext();

export function AudioProvider({ children }) {
  // useState
  const [isPremium, setIsPremium] = useState(false);
  const [duration, setDuration] = useState(0);
  const [isLastSong, setIsLastSong] = useState(false);
  const [isFirstSong, setIsFirstSong] = useState(false);

  const dispatch = useDispatch();

  const {
    isPlaying,
    currentSong,
    curSongId,
    shuffle,
    repeat,
    autoPlay,
    listMusicCurrent,
    listRecommedPlaylist,
  } = useSelector((state) => state.music);

  // useRef
  const isPlayingRef = useRef(isPlaying);
  const audio = useRef(new Audio());

  const { next, prev, Shuffle } = useAudioPlayer();

  const { isPlayingAd, playAdAfterVipLimit, setIsPlayingAd } =
    useAudioAdvertisement(audio, () => {
      next();
    });

  useListenHistory(audio, currentSong);
  
  useMediaSession(currentSong, audio, { next, prev });

  useEffect(() => {
    const indexCurrentSong = listMusicCurrent.findIndex(
      (item) => item.id === curSongId
    );
    setIsFirstSong(indexCurrentSong === 0);
    setIsLastSong(indexCurrentSong === listMusicCurrent.length - 1);
  }, [curSongId, listMusicCurrent]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    setIsPlayingAd(false);
  }, [curSongId, setIsPlayingAd]);

  useEffect(() => {
    const audioEl = audio.current;
    setDuration(currentSong.duration);

    const handleCanPlay = () => {
      handleCanPlayAudio(audioEl, isPlayingRef.current);
    };

    if (currentSong.id !== undefined) {
      const loadAudio = async () => {
        const url = await fetchAudioUrl(currentSong.id);
        setIsPremium(url.check);
        if (url && audioEl) {
          if (!audioEl.paused) {
            audioEl.pause();
          }
          audioEl.src = url.url;
          audioEl.load();
        }
        audioEl.addEventListener("canplay", handleCanPlay);
      };
      loadAudio();
    }

    return () => {
      audioEl.pause();
      audioEl.removeEventListener("canplay", handleCanPlay);
    };
  }, [currentSong]);

  useEffect(() => {
    const audioEl = audio.current;
    if (!audioEl) return;
    const handleEnded = () => {
      if (isPlayingAd) return;
      if (currentSong?.vipSong && audio.current.currentTime > 14) {
        dispatch(actions.play(false));
        playAdAfterVipLimit();
        toast.success("Bài hát VIP! Bạn cần tài khoản Premium để nghe đầy đủ.");
        return;
      }
      if (repeat === 2) {
        audioEl.currentTime = 0;
        audioEl.play();
      } else if (repeat === 1 && isLastSong) {
        const firstSong = listMusicCurrent[0];
        dispatch(actions.setCurSongId(firstSong.id));
      } else if (shuffle) {
        Shuffle();
      } else if (repeat === 0 && isLastSong) {
        const firstSong = listRecommedPlaylist[0];
        dispatch(actions.setCurSongId(firstSong.id));
        dispatch(actions.deteleItemRecommedPlaylistCurrent(firstSong.id));
        dispatch(actions.addListMusicCurrent(firstSong));
        dispatch(actions.addListIdMusicCurrent(firstSong.id));
      } else {
        next();
      }
    };

    audioEl.addEventListener("ended", handleEnded);

    return () => {
      audioEl.removeEventListener("ended", handleEnded);
    };
  }, [repeat, isLastSong, currentSong, isPlayingAd]);

  const value = {
    audio,
    isPremium,
    duration,
    next,
    prev,
    autoPlay,
    isFirstSong,
    isLastSong,
    isPlayingAd
  };

  return (
    <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
  );
}

export const useAudioContext = () => useContext(AudioContext);

import { useState, useCallback } from "react";
const useAudioAdvertisement = (audioRef, onAdEndedCallback) => {
  const [isPlayingAd, setIsPlayingAd] = useState(false);

  const playAdAfterVipLimit = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
    }

    audio.removeEventListener("canplay", audio.onCanPlay);
    audio.removeEventListener("ended", audio.onAdEnded);

    setIsPlayingAd(true);
    const adUrl =
      "https://res.cloudinary.com/dsk9qyvn1/video/upload/v1756008479/songs/mp3/zf4spvhgds3ksvye4l5b.mp3";
    audio.src = adUrl;
    audio.load();
    const onAdEnded = () => {
      setIsPlayingAd(false);
      if (onAdEndedCallback) onAdEndedCallback();
      audio.removeEventListener("ended", onAdEnded);
    };
    const onCanPlay = () => {
      audio.play().catch((e) => {
        console.warn("Failed to play ad:", e);
      });
      audio.removeEventListener("canplay", onCanPlay);
    };
    audio.addEventListener("canplay", onCanPlay);
    audio.addEventListener("ended", onAdEnded);
  }, [audioRef, onAdEndedCallback]);

  return {
    isPlayingAd,
    playAdAfterVipLimit,
    setIsPlayingAd,
  };
};


export default useAudioAdvertisement;

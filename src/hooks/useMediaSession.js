import { useEffect } from "react";
import { useDispatch } from "react-redux";
import * as actions from "../store/actions/actionsMusic";

function useMediaSession(currentSong, audioRef, controls = {}) {
  const dispatch = useDispatch();

  useEffect(() => {
    if ("mediaSession" in navigator && currentSong) {
      const metadata = {
        title: currentSong.name || "Unknown Title",
        artist: currentSong.nameArtistSong || "Unknown Artist",
        album: 'Hải Đăng'
      };

      if (currentSong.avatar) {
        metadata.artwork = [
          {
            src: currentSong.avatar,
            sizes: "2048x2048", 
            type: "image/png",
          },
        ];
      } else {
        metadata.artwork = [
          {
            src: "/default-cover.png",
            sizes: "2048x2048", 
            type: "image/png",
          },
        ];
      }

      navigator.mediaSession.metadata = new window.MediaMetadata(metadata);

      navigator.mediaSession.setActionHandler("play", () => {
        dispatch(actions.play(true));
        audioRef.current.play();
      });

      navigator.mediaSession.setActionHandler("pause", () => {
        dispatch(actions.play(false));
        audioRef.current.pause();
      });

      if (controls.prev) {
        navigator.mediaSession.setActionHandler("previoustrack", controls.prev);
      }

      if (controls.next) {
        navigator.mediaSession.setActionHandler("nexttrack", controls.next);
      }

      navigator.mediaSession.setActionHandler("seekbackward", (details) => {
        const skip = details.seekOffset || 10;
        audioRef.current.currentTime = Math.max(
          audioRef.current.currentTime - skip,
          0
        );
      });

      navigator.mediaSession.setActionHandler("seekforward", (details) => {
        const skip = details.seekOffset || 10;
        audioRef.current.currentTime = Math.min(
          audioRef.current.currentTime + skip,
          audioRef.current.duration
        );
      });

      navigator.mediaSession.setActionHandler("seekto", (details) => {
        if (details.fastSeek && "fastSeek" in audioRef.current) {
          audioRef.current.fastSeek(details.seekTime);
        } else {
          audioRef.current.currentTime = details.seekTime;
        }
      });
    }
  }, [currentSong, audioRef, controls, dispatch]);
}

export default useMediaSession;

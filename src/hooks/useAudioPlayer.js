import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as actions from "../store/actions/actionsMusic";

const useAudioPlayer = () => {
  const { curSongId, shuffle, repeat, autoPlay } = useSelector(
    (state) => state.music
  );
  const dispatch = useDispatch();

  const { listMusicCurrent, listRecommedPlaylist } = useSelector(
    (state) => state.music
  );
  const next = useCallback(() => {
    // lấy vị trí của bài nhạc trong danh sahcs
    const index = listMusicCurrent.findIndex((item) => item.id === curSongId);

    // Nếu phát ngẫu nhiên
    if (shuffle) {
      const otherSongs = listMusicCurrent.filter((item) => item.id !== curSongId);
      if (otherSongs.length === 0) return;
      const randomSong =
        otherSongs[Math.floor(Math.random() * otherSongs.length)];
      dispatch(actions.setCurSongId(randomSong.id));
      dispatch(actions.play(true));
    }

    // Nếu chưa đến bài cuối next bình thường
    else if (index < listMusicCurrent.length - 1) {
      const nextSong = listMusicCurrent[index + 1];
      dispatch(actions.setCurSongId(nextSong.id));
      dispatch(actions.play(true));
    }

    // Nếu đến cuối danh sách và repeat 0 thì lấy bài từ recommend
    else if (
      index === listMusicCurrent.length - 1 &&
      repeat === 0 &&
      listRecommedPlaylist.length > 0 &&
      autoPlay
    ) {
      const firstSong = listRecommedPlaylist[0];
      dispatch(actions.setCurSongId(firstSong.id));
      dispatch(actions.deteleItemRecommedPlaylistCurrent(firstSong.id));
      dispatch(actions.addListMusicCurrent(firstSong));
      dispatch(actions.addListIdMusicCurrent(firstSong.id));
    }

    // Nếu đến cuối danh sách và repeat 1 thì trở lại bài đầu tiên của danh sách
    else if (index === listMusicCurrent.length - 1 && repeat === 1) {
      const firstSong = listMusicCurrent[0];
      dispatch(actions.setCurSongId(firstSong.id));
    }
  }, [
    listMusicCurrent,
    curSongId,
    shuffle,
    repeat,
    listRecommedPlaylist,
    dispatch,
    autoPlay,
  ]);

  const prev = useCallback(() => {
    if (shuffle) {
      const otherSongs = listMusicCurrent.filter((item) => item.id !== curSongId);
      if (otherSongs.length === 0) return;
      const randomSong =
        otherSongs[Math.floor(Math.random() * otherSongs.length)];
      dispatch(actions.setCurSongId(randomSong.id));
      dispatch(actions.play(true));
    } else {
      const index = listMusicCurrent.findIndex((item) => item.id === curSongId);
      if (index > 0) {
        const prevSong = listMusicCurrent[index - 1];
        dispatch(actions.setCurSongId(prevSong.id));
        dispatch(actions.play(true));
      }
    }
  }, [listMusicCurrent, curSongId, shuffle, dispatch]);

  const Shuffle = useCallback(() => {
    const otherSongs = listMusicCurrent.filter((item) => item.id !== curSongId);
    if (otherSongs.length === 0) return;
    const randomSong =
      otherSongs[Math.floor(Math.random() * otherSongs.length)];
    dispatch(actions.setCurSongId(randomSong.id));
  }, [listMusicCurrent, curSongId, dispatch]);

  return { next, prev, Shuffle };
};

export default useAudioPlayer;


export const handleClickItemMusic = (item, dispatch, isPlaying, curSongId, actions) => {
    if (item.mp3File) {
      dispatch(actions.setCurSongId(item.id));
      if (isPlaying && curSongId === item.id) {
        dispatch(actions.play(false));
      } else {
        dispatch(actions.play(true));
      }
    }
  };
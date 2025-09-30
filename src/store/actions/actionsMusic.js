import actionTypes from "./actionTypes";

// bài nhạc hiện tại
export const setCurSongId = (songId) => ({
  type: actionTypes.SET_CUR_SONG_ID,
  songId,
});

// bài nhạc đang phát ở footer
export const setMusicControl = (song) => ({
  type: actionTypes.SET_MUSIC_CONTROL,
  song,
});

// set danh sách id bài hát hiện tại
export const setListIdMusicCurrent = (listID) => ({
  type: actionTypes.SET_LIST_ID_SONGS_CUR,
  listID,
});

export const addListIdMusicCurrent = (songId) => ({
  type: actionTypes.ADD_LIST_ID_SONGS_CUR,
  songId,
});

// set danh sách bài hát hiện tại
export const setListMusicCurrent = (listSongs) => ({
  type: actionTypes.SET_LIST_SONGS_CUR,
  listSongs,
});

export const addListMusicCurrent = (song) => ({
  type: actionTypes.ADD_LIST_SONGS_CUR,
  song,
});

// set danh sách gợi ý bài hát
export const setListRecommedPlaylistCurrent = (listRecommed) => ({
  type: actionTypes.SET_LIST_RECOMMED_PLAYLIST_CUR,
  listRecommed,
});

export const deteleItemRecommedPlaylistCurrent = (songId) => ({
  type: actionTypes.DELETE_ITEM_RECOMMED_PLAYLIST_CUR,
  songId,
});

export const play = (flag) => ({
  type: actionTypes.PLAY,
  flag,
});

export const shuffle = (flag) => ({
  type: actionTypes.SET_SHUFFLE,
  flag,
});

export const repeat = (flag) => ({
  type: actionTypes.SET_REPEAT,
  flag,
});

export const autoPlay = (flag) => ({
  type: actionTypes.SET_AUTOPLAY,
  flag,
});

export const setUrlDispatch = (url) => ({
  type: actionTypes.SET_URL_LIST_SONGS_CUR,
  url,
});

export const setTimes = (flag) => ({
  type: actionTypes.SET_TIMES,
  flag,
});

export const setValueVolume = (valueVolume) => ({
  type: actionTypes.SET_VALUE_VOLUME,
  valueVolume,
});

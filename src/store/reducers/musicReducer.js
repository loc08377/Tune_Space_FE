import actionTypes from "../actions/actionTypes";

const initState = {
  curSongId: null,
  isPlaying: false,
  currentSong: {},
  listIdMusicCurrent: [], // danh sách id dùng để call lại data khi load trang
  listMusicCurrent: [], // danh sách bài nhạc hiện tại
  listRecommedPlaylist: [], // danh sách bài nhạc gợi ý
  shuffle: false,
  repeat: 0, // 0: off, 1: all, 2: one
  autoPlay: true,
  times: 0,
  volume: 50
};
// listCurrentSongs
const musicReducer = (state = initState, action) => {
  switch (action.type) {
    // id bài hát hiện tại
    case actionTypes.SET_CUR_SONG_ID:
      return {
        ...state,
        curSongId: action.songId || null,
      };

    // trạng thái on off bài hát
    case actionTypes.PLAY:
      return {
        ...state,
        isPlaying: action.flag,
      };

    // trạng thái on off bài hát
    case actionTypes.SET_AUTOPLAY:
      return {
        ...state,
        autoPlay: action.flag,
      };

    // trạng thái ngẫu nhiên hay không
    case actionTypes.SET_SHUFFLE:
      return {
        ...state,
        shuffle: action.flag,
      };

    // chế độ lặp lại
    case actionTypes.SET_REPEAT:
      return {
        ...state,
        repeat: action.flag,
      };

    // chế độ lặp lại
    case actionTypes.SET_VALUE_VOLUME:
      return {
        ...state,
        volume: action.valueVolume,
      };

    // set bài hát hiện tại
    case actionTypes.SET_MUSIC_CONTROL:
      return {
        ...state,
        currentSong: action.song,
      };

    // thời gian đã nghe
    case actionTypes.SET_TIMES:
      return {
        ...state,
        times: action.flag,
      };

    // case danh sách id bài hát hiện tại
    case actionTypes.SET_LIST_ID_SONGS_CUR:
      return {
        ...state,
        listIdMusicCurrent: action.listID || null,
      };

    case actionTypes.ADD_LIST_ID_SONGS_CUR:
      return {
        ...state,
        listIdMusicCurrent: [...state.listIdMusicCurrent, action.songId],
      };

    // case danh sách bài hát hiện tại
    case actionTypes.SET_LIST_SONGS_CUR:
      return {
        ...state,
        listMusicCurrent: action.listSongs || null,
      };

    // thêm 1 item vào danh sách bài nhạc hiện tại
    case actionTypes.ADD_LIST_SONGS_CUR:
      return {
        ...state,
        listMusicCurrent: [...state.listMusicCurrent, action.song],
      };

    // case danh sách bài hát gợi ý
    case actionTypes.SET_LIST_RECOMMED_PLAYLIST_CUR:
      return {
        ...state,
        listRecommedPlaylist: action.listRecommed || null,
      };

    // case danh sách bài hát hiện tại
    case actionTypes.DELETE_ITEM_RECOMMED_PLAYLIST_CUR:
      return {
        ...state,
        listRecommedPlaylist: state.listRecommedPlaylist.filter(
          (song) => song.id !== action.songId
        ),
      };

    default:
      return state;
  }
};

export default musicReducer;

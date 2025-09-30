import actionTypes from "../actions/actionTypes";

const initState = {
    playList: [],
};

const playListReducer = (state = initState, action) => {
  switch (action.type) {
    // id bài hát hiện tại
    case actionTypes.GET_PLAYLIST:
      return {
        ...state,
        playList: action.payload 
      };

    default:
      return state;
  }
};

export default playListReducer;

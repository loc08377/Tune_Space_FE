import actionTypes from "../actions/actionTypes";

const initState = {
  musicNewreLeased: [],
  recommedUser: [],
  isUserInteracted: false,
  isControlMusicMobile: false,
  isSideBarMusicMobile: false,
  isSideBarRight: false
};

const appReducer = (state = initState, action) => {
  switch (action.type) {
    case actionTypes.GET_TOP_MUSIC_NEW_RELEASED:
      return {
        ...state,
        musicNewreLeased: action.payload,
      };
    case actionTypes.GET_TOP_MUSIC_RECOMMEND_USER:
      return {
        ...state,
        recommedUser: action.payload,
      };

    case actionTypes.SET_USER_INTERACTED:
      return {
        ...state,
        isUserInteracted: action.payload,
      };

    case actionTypes.SET_IS_CONTROL_MOBILE:
      return {
        ...state,
        isControlMusicMobile: action.payload,
      };

    case actionTypes.SET_IS_SIDEBAR_MOBILE:
      return {
        ...state,
        isSideBarMusicMobile: action.payload,
      };

      case actionTypes.SET_SIDEBAR_RIGHT:
      return {
        ...state,
        isSideBarRight: action.payload,
      };

    default:
      return state;
  }
};

export default appReducer;

import actionTypes from "./actionTypes";
import {
  fetchRecommendUser,
  fetchMusicNewReleased,
} from "../../service/api/apiService";

export const getMusicNewReleased = () => async (dispatch) => {
  try {
    const response = await fetchMusicNewReleased();

    if (response.status === 0) {
      dispatch({
        type: actionTypes.GET_TOP_MUSIC_NEW_RELEASED,
        payload: response.data,
      });
    } else {
      dispatch({
        type: actionTypes.GET_TOP_MUSIC_NEW_RELEASED,
        payload: null,
      });
    }
  } catch (error) {
    dispatch({
      type: actionTypes.GET_TOP_MUSIC_NEW_RELEASED,
      payload: null,
    });
  }
};

export const getRecommendUser = () => async (dispatch) => {
  try {
    const response = await fetchRecommendUser();

    if (response.status === 0) {
      dispatch({
        type: actionTypes.GET_TOP_MUSIC_RECOMMEND_USER,
        payload: response.data,
      });
    } else {
      dispatch({
        type: actionTypes.GET_TOP_MUSIC_RECOMMEND_USER,
        payload: null,
      });
    }
  } catch (error) {
    dispatch({
      type: actionTypes.GET_TOP_MUSIC_RECOMMEND_USER,
      payload: null,
    });
  }
};

export const setUserInteracted = (value) => ({
  type: actionTypes.SET_USER_INTERACTED,
  payload: value,
});


export const isControlMusicMobile = (value) => ({
  type: actionTypes.SET_IS_CONTROL_MOBILE,
  payload: value,
});

export const isSideBarMusicMobile = (value) => ({
  type: actionTypes.SET_IS_SIDEBAR_MOBILE,
  payload: value,
});


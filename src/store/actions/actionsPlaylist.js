import { fetchPlaylist } from "../../service/api/apiService"
import actionTypes from "./actionTypes"

export const getPlaylistUser = () => async (dispatch) => {
    try {
        const response = await fetchPlaylist()
        if(response.status === 0){  
            dispatch({
                type: actionTypes.GET_PLAYLIST,
                payload: response.data
            })
        } else {
            dispatch({
                type: actionTypes.GET_PLAYLIST,
                payload: null
            })
        }

    } catch (error) {
        dispatch({
            type: actionTypes.GET_PLAYLIST,
            payload: null
        })
    }
}



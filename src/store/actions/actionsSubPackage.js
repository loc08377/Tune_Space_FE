import RequestApi from "../../service/requestAPI/requestAPI";
import { getUserInfoFromCookie } from "../../ultis/authUntil";
import actionTypes from "./actionTypes";

// Action hiện tại: Lấy danh sách gói cuar usre
export const getSubscriptionPackageOfUser = () => async (dispatch) => {
    const userToken = getUserInfoFromCookie();
    try {
        const response = await RequestApi({
            pathParams: `/subscription-packages/user/${userToken.id}`,
            methodParams: "GET",
        });

        if (response.status === 0) {
            dispatch({
                type: actionTypes.GET_SUBPACKAGE_USER,
                payload: response.data,
            });
        } else {
            dispatch({
                type: actionTypes.GET_SUBPACKAGE_USER,
                payload: null,
            });
        }
    } catch (error) {
        dispatch({
            type: actionTypes.GET_SUBPACKAGE_USER,
            payload: null,
        });
    }
};

// Action mới: Lấy trạng thái VIP và số ngày còn lại
export const getSubscriptionStatus = () => async (dispatch) => {
    const userToken = getUserInfoFromCookie();

    try {
        const response = await RequestApi({
            pathParams: `/subscription-packages/status/user/${userToken.id}`,
            methodParams: "GET",
        });

        if (response.status === 0) {
            console.log("ckcka" + response.data.daysRemaining);
            dispatch({
                type: actionTypes.GET_SUBSCRIPTION_STATUS,
                payload: {
                    isVip: response.data.vip || false,
                    daysRemaining: response.data.daysRemaining || 0,
                },
            });
        } else {
            dispatch({
                type: actionTypes.GET_SUBSCRIPTION_STATUS,
                payload: { isVip: false, daysRemaining: 0 },
            });
        }
    } catch (error) {
        dispatch({
            type: actionTypes.GET_SUBSCRIPTION_STATUS,
            payload: { isVip: false, daysRemaining: 0 },
        });
    }
};


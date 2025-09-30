import actionTypes from "../actions/actionTypes";

const initState = {
  listSubpackageOfUser: [],
  subscriptionStatus: { isVip: false, daysRemaining: 0 },

};

const subpackageReducer = (state = initState, action) => {
  switch (action.type) {
    case actionTypes.GET_SUBPACKAGE_USER:
      return {
        ...state,
        listSubpackageOfUser: action.payload || [], // Đảm bảo luôn là mảng, tránh null
      };

    case actionTypes.GET_SUBSCRIPTION_STATUS:
      return {
        ...state,
        subscriptionStatus: action.payload || {
          isVip: false,
          daysRemaining: 0,
        },
      };

  
    default:
      return state;
  }
};

export default subpackageReducer;

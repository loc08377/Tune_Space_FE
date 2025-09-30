const initState = {
    dataTheme:[],
}

const themeReducer = (state = initState, action) => {
    switch (action.type) {
        case "LOAD_DATA_THEME":
            return {
                ...state,
                dataTheme: action.dataTheme,
            };
        default:
            return state;
    }
};

export default themeReducer;

import appReducer from "./appReducer";
import { combineReducers } from "redux";
import persistReducer from "redux-persist/es/persistReducer";
import storage from "redux-persist/lib/storage";
import autoMergeLevel2 from "redux-persist/es/stateReconciler/autoMergeLevel2";
import musicReducer from "./musicReducer";
import authReducer from "./authReducer";
import subpackageReducer from "./subpackageReducer";
import themeReducer from "./themeReduce";
import playListReducer from "./playListReducer";

const commonConfig = {
  storage: storage,
  stateReconciler: autoMergeLevel2,
};

const musicConfig = {
  ...commonConfig,
  key: "music",
  whitelist: ["curSongId", "listIdMusicCurrent", "shuffle", "repeat", "autoPlay", "times", "volume"],
  // transforms: [encrypt],
};

const rootReducer = combineReducers({
  app: appReducer,
  subpackage: subpackageReducer,
  music: persistReducer(musicConfig, musicReducer),
  auth: authReducer,
  playList: playListReducer,
  theme: themeReducer,
});

export default rootReducer;

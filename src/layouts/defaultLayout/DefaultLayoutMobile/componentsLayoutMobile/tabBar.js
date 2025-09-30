import * as React from "react";
import { useNavigate } from "react-router-dom";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import icons from "../../../../ultis/icons";
import PlayBar from "./playBar";
import { useSelector } from "react-redux";

const { FaChartLine, IoHome, IoAddCircleOutline, MdOutlineLibraryMusic } =
  icons;

function TabBar() {
  const [value, setValue] = React.useState("/");
  const navigate = useNavigate();
  const { curSongId } = useSelector((state) => state.music);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    navigate(newValue);
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        zIndex: 50,
      }}
    >

      <BottomNavigation
        showLabels
        value={value}
        onChange={handleChange}
        sx={{
          backgroundColor: "#170f23",
          boxShadow: "0 -1px 6px rgba(0,0,0,0.2)",
        }}
        className="tab-bar"
      >
        <BottomNavigationAction
          label="Trang chủ"
          value="/"
          icon={<IoHome size={24} />}
          sx={{
            color: "#9ca3af",
            "&.Mui-selected": { color: "#6b21a8" },
          }}
        />
        <BottomNavigationAction
          label="BXH"
          value="/topSong"
          icon={<FaChartLine size={24} />}
          sx={{
            color: "#9ca3af",
            "&.Mui-selected": { color: "#6b21a8" },
          }}
        />
        <BottomNavigationAction
          label="Thư viện"
          value="/categoriesSong"
          icon={<MdOutlineLibraryMusic size={24} />}
          sx={{
            color: "#9ca3af",
            "&.Mui-selected": { color: "#6b21a8" },
          }}
        />
        <BottomNavigationAction
          label="Playlist"
          value="/user-profile/play-list"
          icon={<IoAddCircleOutline size={24} />}
          sx={{
            color: "#9ca3af",
            "&.Mui-selected": { color: "#6b21a8" },
          }}
        />
      </BottomNavigation>
    </div>
  );
}

export default TabBar;

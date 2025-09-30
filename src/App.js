import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { privateRoutes } from "./routes/routesPrivate";
import { AdminRouter } from "./routes/adminRoutes";
import DefaultLayoutDesktop from "./layouts/defaultLayout/DefaultLayoutDesktop/defaultLayoutDesktop.js";
import AdminLayout from "./layouts/adminLayout/adminLayout";
import creatorLayout from "./layouts/creatorLayout/creatorLayout.js";
import { ToastContainer } from "react-toastify";
import actionTypes from "./store/actions/actionTypes.js";
import { useDispatch, useSelector } from "react-redux";
import "./App.scss";
import "./index.css";
import AdminRoute from "./routes/AdminRoute.js";
import CreatorRoute from "./routes/routeCreator.js";
import { CreatorRouter } from "./routes/creatorRoutes.js";

import { GetDataTheme } from "./layouts/defaultLayout/componentsDefaultLayout/dataTheme.js";
import { getCookie } from "./ultis/authUntil.js";
import * as actions from "./store/actions/actionsPlaylist.js";
import * as actionHome from "./store/actions/actionsHome.js";

import DefaultLayoutMobile from "./layouts/defaultLayout/DefaultLayoutMobile/defaultLayoutMobile.js";

import useForceLogout from "./hooks/useForceLogout.js";

function App() {
  useForceLogout();

  const dispatch = useDispatch();
  const token = getCookie("token") || null;

  useEffect(() => {
    if (token) {
      dispatch(actions.getPlaylistUser());
    }
  }, [token, dispatch]);

  // này là kiểm tra theme của người dùng nhe
  let isTheme = false;
  useEffect(() => {
    loadData();
    savedTheme();
  }, []);

  const loadData = async () => {
    const data = await GetDataTheme();

    dispatch({
      type: actionTypes.LOAD_DATA_THEME,
      dataTheme: data,
    });

    // ✅ kiểm tra nếu chưa có theme lưu trong localStorage
    const savedTheme = localStorage.getItem("user_setting_theme");
    if (!savedTheme) {
      const defaultTheme = data.find((t) => t.title === "Mặc định");
      if (defaultTheme) {
        // lưu vào localStorage
        localStorage.setItem(
          "user_setting_theme",
          JSON.stringify(defaultTheme.properties)
        );

        // áp dụng CSS variables
        Object.entries(defaultTheme.properties).forEach(([key, value]) => {
          document.documentElement.style.setProperty(
            `--${key}`,
            key === "backgroundImg" ? `url(${value})` : value
          );
        });
      }
    }
  };
  const savedTheme = () => {
    const savedTheme = localStorage.getItem("user_setting_theme");
    if (savedTheme) {
      const theme = JSON.parse(savedTheme);
      Object.entries(theme).forEach(([key, value]) => {
        document.documentElement.style.setProperty(
          `--${key}`,
          key === "backgroundImg" ? `url(${value})` : value
        );
      });
    }
  };

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type === "APPLY_THEME") {
        const theme = event.data.theme;
        Object.entries(theme.properties).forEach(([key, value]) => {
          document.documentElement.style.setProperty(
            `--${key}`,
            key === "backgroundImg" ? `url(${value})` : value
          );
        });
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  useEffect(() => {
    const handleUserInteraction = () => {
      console.log("User interacted!");
      dispatch(actionHome.setUserInteracted(true));
    };
    window.addEventListener("click", handleUserInteraction, { once: true });
    window.addEventListener("touchstart", handleUserInteraction, {
      once: true,
    });

    return () => {
      window.removeEventListener("click", handleUserInteraction);
      window.removeEventListener("touchstart", handleUserInteraction);
    };
  }, [dispatch]);

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className={`App`}>
      <>
        {isTheme === true && (
          <>
            <div className="glow pink-left-glow"></div>
            <div className="glow pink-right-glow"></div>
          </>
        )}
      </>

      <ToastContainer />
      <Routes>
        {/* Private User Routes */}
        {privateRoutes.map((route, index) => {
          const Layout =
            route.layout ||
            (isMobile ? DefaultLayoutMobile : DefaultLayoutDesktop);
          const Page = route.component;
          return (
            <Route
              path={route.path}
              key={`private-${index}`}
              element={
                <>
                  <>
                    <div className="glow pink-left-glow"></div>
                    <div className="glow pink-right-glow"></div>
                  </>
                  <Layout>
                    <div className="pageContent">
                      <Page />
                    </div>
                  </Layout>
                </>
              }
            />
          );
        })}

        {/* Creator Routes */}
        {CreatorRouter.map((route, index) => {
          const Layout = route.layout || creatorLayout;
          const Page = route.component;
          return (
            <Route
              path={route.path}
              key={`creator-${index}`}
              element={
                <CreatorRoute>
                  <Layout>
                    <Page />
                  </Layout>
                </CreatorRoute>
              }
            />
          );
        })}

        {/* Admin Routes */}
        {AdminRouter.map((route, index) => {
          const Layout = route.layout || AdminLayout;
          const Page = route.component;
          return (
            <Route
              path={route.path}
              key={`admin-${index}`}
              element={
                <AdminRoute>
                  <Layout>
                    <Page />
                  </Layout>
                </AdminRoute>
              }
            />
          );
        })}
      </Routes>
    </div>
  );
}

export default App;

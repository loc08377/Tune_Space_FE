import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Client } from "@stomp/stompjs";
import { getUserInfoFromCookie } from "../ultis/authUntil";
import SockJS from "sockjs-client";

const useForceLogout = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const userInfo = getUserInfoFromCookie();
        if (!userInfo || !userInfo.id) return;

        const userId = userInfo.id;

        const client = new Client({
             webSocketFactory: () => new SockJS("http://localhost:8080/ws"), 
            reconnectDelay: 5000,
            // debug: (str) => console.log(str),
        });

        client.onConnect = () => {
            console.log("Connected to WebSocket");

            // Subscribe topic riêng của user
            client.subscribe(`/topic/force-logout/${userId}`, (message) => {
                const text = message.body;
                alert(text); // thông báo tùy chọn
                document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                document.cookie = "userInfo=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                localStorage.clear();
                navigate("/login");
            });
        };

        client.activate();

        return () => client.deactivate();
    }, [navigate]);
};

export default useForceLogout;

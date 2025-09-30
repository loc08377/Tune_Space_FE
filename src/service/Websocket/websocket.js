import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import { toast } from "react-toastify";
import { getUserInfoFromCookie } from "../../ultis/authUntil";

let stompClient = null;

const userInfor = getUserInfoFromCookie()

export const connectWebSocket = (onSongUpdateCallback, onNotificationAdminCallback, onNotificationCreatorCallback) => {
  const socket = new SockJS("http://localhost:8080/ws"); 
  stompClient = new Client({
    webSocketFactory: () => socket,
    reconnectDelay: 5000,
    onConnect: () => {
      console.log("✅ WebSocket connected");
      stompClient.subscribe("/topic/song-update", (message) => {
        const updatedSong = JSON.parse(message.body);
        console.log("Đã nhận cập nhật bài hát:", updatedSong);
        onSongUpdateCallback(updatedSong);
      });

      stompClient.subscribe(`/topic/notifications/admin/${userInfor.id}`, (message) => {
        const notification = message.body;
        toast.success(notification);
        alert("🔔 Thông báo riêng:" + notification);
        onNotificationAdminCallback(notification);
      });

      stompClient.subscribe(`/topic/notifications/creator/${userInfor.id}`, (message) => {
        const notification = message.body;
        toast.success(notification);
        alert("🔔 Thông báo riêng:" + notification);
        onNotificationCreatorCallback(notification);
      });
    },
    onStompError: (frame) => {
      console.error("Lỗi WebSocket:", frame);
    },
  });

  stompClient.activate();
};

export const disconnectWebSocket = () => {
  if (stompClient) {
    stompClient.deactivate();
    console.log("WebSocket disconnected");
  }
};

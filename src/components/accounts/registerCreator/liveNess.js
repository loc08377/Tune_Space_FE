import { useRef, useState } from "react";

/**
 * Quay video liveness 5–6 s và
 * gọi onVideoReady(file) khi xong
 */
export default function Liveness({ onVideoReady }) {
  const [recording, setRecording] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);

  /* Bắt đầu quay */
  async function startRecording() {
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({
        video: { width: 720, height: 720, frameRate: { ideal: 30, min: 24 } }
      });

      videoRef.current.srcObject = streamRef.current;
      await videoRef.current.play();

      chunksRef.current = [];

      /* Ưu tiên mp4-H264 nếu hỗ trợ */
      const mime = MediaRecorder.isTypeSupported("video/mp4;codecs=h264")
        ? "video/mp4;codecs=h264"
        : "video/webm;codecs=vp8";

      recorderRef.current = new MediaRecorder(streamRef.current, { mimeType: mime });
      recorderRef.current.ondataavailable = e => chunksRef.current.push(e.data);
      recorderRef.current.onstop = saveVideo;

      recorderRef.current.start();
      setRecording(true);

      /* Tự dừng sau 6 giây */
      setTimeout(() => recorderRef.current.stop(), 6000);
    } catch (err) {
      alert("Không mở được webcam: " + err.message);
    }
  }

  /* Sau khi recorder.stop() */
  function saveVideo() {
    const blob = new Blob(chunksRef.current, { type: recorderRef.current.mimeType });
    const ext = blob.type.includes("mp4") ? "mp4" : "webm";
    const file = new File([blob], `liveness.${ext}`, { type: blob.type });

    onVideoReady(file); // ⬅️ gửi file ra ngoài
    cleanup();
  }

  function cleanup() {
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    if (videoRef.current) videoRef.current.srcObject = null;
    setRecording(false);
  }

  /* UI */
  return (
    <div className="tw-space-y-3 tw-bg-neutral-900 tw-p-4 tw-rounded-2xl tw-border tw-border-neutral-700">
      <p className="tw-font-semibold tw-text-white">Bước 2: Quay video Liveness (6 giây)</p>

      <button
        onClick={startRecording}
        className="tw-w-full tw-bg-blue-600 tw-text-white tw-font-medium tw-py-2 tw-rounded-xl tw-transition hover:tw-bg-blue-700 disabled:tw-opacity-60"
        disabled={recording}
      >
        {recording ? "⏺️ Đang quay…" : "🎥 Bắt đầu quay"}
      </button>

      <video
        ref={videoRef}
        className="tw-w-full tw-rounded-xl tw-mt-2 tw-bg-black"
        autoPlay
        muted
        playsInline
      />

      {recording && <p className="tw-text-emerald-400">⏳ Đang quay… chờ 6 s</p>}
    </div>
  );
}

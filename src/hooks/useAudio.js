import { useAudioContext } from "../components/audioElements/audioProvider.js";

export default function useAudio() {
  const { audio, isPremium, isPlayingAd } = useAudioContext();

  if (!audio) {
    throw new Error("useAudio must be used within an AudioProvider");
  }

  return { audio, isPremium, isPlayingAd }; // return cả 2
}

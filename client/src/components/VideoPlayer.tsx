import { useEffect, useRef } from "react";

type VideoPlayerProps = {
  src: string;
};

declare global {
  interface Window {
    jwplayer: any;
  }
}

const VideoPlayer = ({ src }: VideoPlayerProps) => {
  const playerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!playerRef.current || !window.jwplayer) return;

    // 🔑 Set license key
    window.jwplayer.key = "cLGMn8T20tGvW+0eXPhq4NNmLB57TrscPjd1IyJF84o=";

    const player = window.jwplayer(playerRef.current);

    player.setup({
      file: src,
      width: "100%",
      aspectratio: "16:9",
      autostart: true,
    });

    return () => {
      player.remove();
    };
  }, [src]);

  return <div ref={playerRef} />;
};

export default VideoPlayer;
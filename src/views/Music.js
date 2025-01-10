import React, { useRef, useState } from "react";
import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";
import playMusic from "../assets/images/play.svg";
import pauseMusic from "../assets/images/pause.svg";
import previous from "../assets/images/Previous.svg";
import next from "../assets/images/Next.svg";
import showPlayerIcon from "../assets/images/toggle_music.svg";
import hidePlayerIcon from "../assets/images/toggle_music.svg";
import Music1 from "../assets/images/musicnpc.mp3";
import Music2 from "../assets/images/NPC-2.mp3";

const MusicButton = () => {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlayerVisible, setIsPlayerVisible] = useState(false);
  const audioPlayerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const tracks = [Music1, Music2];
  const trackNames = ["NPC song - Gunha feat Doctor PreBallin", "NPC song - Yukai"];

  const handleNextTrack = () => {
    const nextTrack = (currentTrack + 1) % tracks.length;
    setCurrentTrack(nextTrack);
    if (audioPlayerRef.current) {
      audioPlayerRef.current.audio.current.src = tracks[nextTrack];
      audioPlayerRef.current.audio.current.play().catch((error) => {
        console.error("Failed to play audio:", error);
      });
    }
  };

  const handlePrevTrack = () => {
    const prevTrack = (currentTrack - 1 + tracks.length) % tracks.length;
    setCurrentTrack(prevTrack);
    if (audioPlayerRef.current) {
      audioPlayerRef.current.audio.current.src = tracks[prevTrack];
      audioPlayerRef.current.audio.current.play().catch((error) => {
        console.error("Failed to play audio:", error);
      });
    }
  };

  const togglePlayerVisibility = () => {
    setIsPlayerVisible(!isPlayerVisible);
  };

  const handlePlayPause = () => {
    if (audioPlayerRef.current) {
      if (audioPlayerRef.current.audio.current.paused) {
        audioPlayerRef.current.audio.current.play().catch((error) => {
          console.error("Failed to play audio:", error);
        });
        setIsPlaying(true);
      } else {
        audioPlayerRef.current.audio.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className={`music-widget ${isPlayerVisible ? "" : "no-border"}`}>
      <div className={`player-container ${isPlayerVisible ? "" : "hidden"}`}>
        <div className="music-widget-title-bar">
          <span>NPC playlist</span>
          <button onClick={togglePlayerVisibility} className="close-button">
            &times;
          </button>
        </div>   
          <ul className="song-list">
            {trackNames.map((name, index) => (
              <li
                key={index}
                onClick={() => setCurrentTrack(index)}
                className={currentTrack === index ? "active" : ""}
              >
                {name}
              </li>
            ))}
          </ul>
          <AudioPlayer
            ref={audioPlayerRef}
            src={tracks[currentTrack]}
            autoPlay={true}
            showSkipControls={false}
            showJumpControls={false}
            customIcons={{
              play: <img src={playMusic} alt="Play Music" className="icon play-icon" />,
              pause: <img src={pauseMusic} alt="Pause Music" className="icon pause-icon" />,
              loopOff: true,
            }}
            showFilledProgress={true}
            showVolumeControl={true}
            style={{
              background:"none",
              border: "none",
              borderRadius: "0px",
            }}
            onEnded={handleNextTrack}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
          <div className="control-section">
            <div className="control-buttons">
              <button onClick={handlePrevTrack} className="control-button">
                <img src={previous} alt="Previous Track" />
              </button>
              <button onClick={handlePlayPause} className="control-button">
                <img src={isPlaying ? pauseMusic : playMusic} alt="Play/Pause" />
              </button>
              <button onClick={handleNextTrack} className="control-button">
                <img src={next} alt="Next Track" />
              </button>
              </div>
                <div className="rhap_volume-controls" />
              </div>
          </div>
      <button onClick={togglePlayerVisibility} className="toggle-button">
        <img src={isPlayerVisible ? hidePlayerIcon : showPlayerIcon} alt="Toggle Player" />
      </button>
    </div>
  );
};

export default MusicButton;


import React, { useState, useRef } from 'react';

// This is your Database (You can add more songs here later!)
const SONG_DATA = [
  { id: 1, title: "Night Drive", artist: "SynthWave", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400" },
  { id: 2, title: "Ocean Breeze", artist: "ChillOut", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", cover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=400" },
  { id: 3, title: "Urban Jungle", artist: "Lo-Fi Beats", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400" },
];

export default function App() {
  const [currentSong, setCurrentSong] = useState(SONG_DATA[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const handlePlayPause = () => {
    if (isPlaying) { audioRef.current.pause(); } 
    else { audioRef.current.play(); }
    setIsPlaying(!isPlaying);
  };

  const playSong = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
    // Timeout gives the browser a millisecond to load the new URL
    setTimeout(() => audioRef.current.play(), 100);
  };

  return (
    <div className="app-container">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h1 className="logo">SONIFY</h1>
        <nav>
          <div className="nav-item active">🏠 Home</div>
          <div className="nav-item">🔍 Search</div>
          <div className="nav-item">📚 Your Library</div>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="content">
        <header className="header">
          <h2>Trending Now</h2>
        </header>
        
        <div className="song-grid">
          {SONG_DATA.map((song) => (
            <div key={song.id} className="song-card" onClick={() => playSong(song)}>
              <div className="image-container">
                <img src={song.cover} alt={song.title} />
                <button className="play-overlay">▶</button>
              </div>
              <h3>{song.title}</h3>
              <p>{song.artist}</p>
            </div>
          ))}
        </div>
      </main>

      {/* BOTTOM PLAYER BAR */}
      <footer className="player-bar">
        <div className="current-track">
          <img src={currentSong.cover} alt="art" />
          <div>
            <h4>{currentSong.title}</h4>
            <p>{currentSong.artist}</p>
          </div>
        </div>

        <div className="player-controls">
          <button onClick={handlePlayPause} className="main-play">
            {isPlaying ? "⏸" : "▶"}
          </button>
          <audio ref={audioRef} src={currentSong.url} />
        </div>

        <div className="volume-bar">
          <span>🔊</span>
          <div className="slider"></div>
        </div>
      </footer>
    </div>
  );
}
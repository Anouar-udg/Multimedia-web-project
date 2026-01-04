import React from 'react';

const AudioPlayer = () => {
    return (
        <div className="audio-player-container">
            <h3>Sounds of Empordà</h3>
            <p>Immerse yourself in the atmosphere of our land</p>

            {/* 
        Audio Clip
        File: audio_backgroud.mp3
      */}

            <audio controls className="custom-audio" style={{ marginTop: '1rem', width: '100%' }}>
                <source src="/src/assets/multimedia/audio_backgroud.mp3" type="audio/mpeg" />
                Your browser does not support the audio element.
            </audio>
        </div>
    );
};

export default AudioPlayer;

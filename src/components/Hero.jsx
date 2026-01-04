import React from 'react';

const Hero = () => {
    return (
        <div className="hero-container">
            {/* 
        Video Background
        File: video_la_bisbal.mp4
      */}
            <video autoPlay loop muted playsInline className="hero-video">
                <source src="/src/assets/multimedia/video_la_bisbal.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            <div className="hero-overlay">
                <h1>La Bisbal d'Empordà</h1>
                <p>Capital of Ceramics and Good Living</p>
            </div>
        </div>
    );
};

export default Hero;

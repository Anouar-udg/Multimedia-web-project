import React from 'react';

const ImageShowcase = () => {
    return (
        <section className="image-showcase">
            <h2>Charming Corners</h2>
            <div className="image-container">
                {/* 
          Edited Image
          File: imatge_la bisbal.png
        */}
                <img
                    src="/src/assets/multimedia/imatge_la bisbal.png"
                    alt="La Bisbal d'Empordà Edited"
                    className="featured-image"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.parentNode.innerHTML = '<div style="padding:2rem;text-align:center;color:#666;border:2px dashed #999"><h3>[IMAGE NOT FOUND]</h3><p>Ensure <code>imatge_la bisbal.png</code> is in <code>src/assets/multimedia/</code></p></div>';
                    }}
                />
            </div>
            <p className="image-caption">An artistic view of La Bisbal (Edited Image)</p>
        </section>
    );
};

export default ImageShowcase;

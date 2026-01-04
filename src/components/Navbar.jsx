import React from 'react';

const Navbar = ({ cartCount, onGoToCart }) => {
    return (
        <nav className="navbar">
            <div className="navbar-logo">Visit La Bisbal</div>
            <ul className="navbar-links">
                <li><a href="#hero">Home</a></li>
                <li><a href="#activities">Activities</a></li>
            </ul>
            <div className="navbar-cart">
                <button onClick={onGoToCart} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: 'inherit' }}>
                    My Plan ({cartCount})
                </button>
            </div>
        </nav>
    );
};

export default Navbar;

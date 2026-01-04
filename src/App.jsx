import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImageShowcase from './components/ImageShowcase';
import AudioPlayer from './components/AudioPlayer';
import ActivityList from './components/ActivityList';
import Cart from './components/Cart';
import PaymentPage from './components/PaymentPage';
import './index.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [view, setView] = useState('home'); // 'home' or 'checkout'

  const addToCart = (activity) => {
    setCartItems([...cartItems, activity]);
  };

  const removeFromCart = (indexToRemove) => {
    setCartItems(cartItems.filter((_, index) => index !== indexToRemove));
  };

  const handleCheckout = () => {
    setView('checkout');
  };

  const handleBackToHome = () => {
    setView('home');
  };

  const handlePaymentSuccess = () => {
    alert("Payment Successful! Enjoy your trip to La Bisbal.");
    setCartItems([]);
    setView('home');
  };

  if (view === 'checkout') {
    return (
      <PaymentPage
        cartItems={cartItems}
        onBack={handleBackToHome}
        onPay={handlePaymentSuccess}
      />
    );
  }

  return (
    <div className="app">
      <Navbar cartCount={cartItems.length} onGoToCart={handleCheckout} />

      <main>
        <section id="hero">
          <Hero />
        </section>

        <div className="content-wrapper">
          <div className="main-column">
            <section className="intro-text">
              <h2>Discover Authentic Empordà</h2>
              <p>
                Welcome to a journey through the history, ceramics, and landscapes of La Bisbal d'Empordà.
                Use the planner to organize your perfect visit.
              </p>
            </section>

            <ImageShowcase />
            <AudioPlayer />
            <section id="activities">
              <ActivityList onAdd={addToCart} />
            </section>
          </div>

          <aside className="sidebar" id="planner">
            <Cart
              items={cartItems}
              onRemove={removeFromCart}
              onCheckout={handleCheckout}
            />
          </aside>
        </div>
      </main>

      <footer>
        <p>&copy; 2025 Visit La Bisbal. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

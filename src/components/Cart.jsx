import React from 'react';

const Cart = ({ items, onRemove, onCheckout }) => {
    const total = items.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="cart-container">
            <h3>Your Trip Plan</h3>
            {items.length === 0 ? (
                <div className="empty-cart">
                    <p>No activities selected.</p>
                    <small>Click "Add" on activities to start.</small>
                </div>
            ) : (
                <>
                    <ul className="cart-items">
                        {items.map((item, index) => (
                            <li key={`${item.id}-${index}`} className="cart-item">
                                <div className="cart-item-info">
                                    <span className="cart-item-title">{item.title}</span>
                                    <span className="cart-item-price">{item.price === 0 ? 'Free' : `€${item.price}`}</span>
                                </div>
                                <button onClick={() => onRemove(index)} className="remove-btn" aria-label="Remove">
                                    &times;
                                </button>
                            </li>
                        ))}
                    </ul>
                    <div className="cart-total">
                        <strong>Estimated Total:</strong>
                        <strong>€{total}</strong>
                    </div>
                    <button className="checkout-btn" onClick={onCheckout}>
                        Proceed to Checkout
                    </button>
                </>
            )}
        </div>
    );
};

export default Cart;

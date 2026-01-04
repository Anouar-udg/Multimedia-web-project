import React, { useState } from 'react';
import './PaymentPage.css';

const PaymentPage = ({ cartItems, onBack, onPay }) => {
    const [processing, setProcessing] = useState(false);
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    const handlePay = (e) => {
        e.preventDefault();
        setProcessing(true);
        // Simulate payment processing
        setTimeout(() => {
            onPay();
            setProcessing(false);
        }, 2000);
    };

    return (
        <div className="payment-page">
            <div className="payment-container">
                <h2>Checkout Securely</h2>
                <div className="order-summary">
                    <h3>Order Summary</h3>
                    <ul>
                        {cartItems.map((item, index) => (
                            <li key={index}>
                                <span>{item.title}</span>
                                <span>€{item.price}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="total-row">
                        <strong>Total</strong>
                        <strong>€{total}</strong>
                    </div>
                </div>

                <form className="payment-form" onSubmit={handlePay}>
                    <h3>Payment Details</h3>
                    <input type="text" placeholder="Cardholder Name" required />
                    <input type="text" placeholder="Card Number" maxLength="16" required />
                    <div className="form-row">
                        <input type="text" placeholder="MM/YY" maxLength="5" required />
                        <input type="text" placeholder="CVC" maxLength="3" required />
                    </div>
                    <div className="actions">
                        <button type="button" onClick={onBack} className="back-btn">Back to Plan</button>
                        <button type="submit" className="pay-btn" disabled={processing}>
                            {processing ? 'Processing...' : `Pay €${total}`}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PaymentPage;

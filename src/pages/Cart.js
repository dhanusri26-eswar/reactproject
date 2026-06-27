import React from 'react';

function Cart({ cart, removeFromCart, updateQuantity }) {
  const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = item.defaultPrice ? item.defaultPrice / 100 : 150;
      return total + (price * item.quantity);
    }, 0);
  };

  const itemTotal = getTotal();
  const deliveryFee = 43;
  const platformFee = 5;
  const gst = 79;
  const grandTotal = itemTotal > 0 ? itemTotal + deliveryFee + platformFee + gst : 0;

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <img src="/images/2xempty_cart_yfxml0.avif" alt="Empty Cart" onError={(e) => e.target.style.display = 'none'} />
        <h2>Your Cart is empty</h2>
        <p>You can go to home page to view more restaurants</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-left">
        <div className="cart-box account-box">
          <div className="box-header">
            <h3>Account</h3>
            <p>To place your order now, log in to your existing account or sign up</p>
          </div>
          <div className="account-actions">
            <button className="btn-outline">Have an Account<br/><strong>LOG IN</strong></button>
            <button className="btn-solid">New To Food Web?<br/><strong>SIGN UP</strong></button>
          </div>
          <img src="/images/ROLL.avif" alt="Roll" className="box-img" onError={(e) => e.target.style.display = 'none'} />
        </div>
        
        <div className="cart-box disabled-box">
          <h3>Delivery Address</h3>
        </div>
        
        <div className="cart-box disabled-box">
          <h3>Payment</h3>
          <p>To place your order now, log in to your existing account or sign up</p>
        </div>
      </div>
      
      <div className="cart-right">
        <div className="cart-items-container">
          <h3 className="cart-title">Items in Cart</h3>
          <div className="cart-item-list">
            {cart.map(item => {
              const price = item.defaultPrice ? item.defaultPrice / 100 : 150;
              return (
                <div key={item.id} className="checkout-item">
                  <div className="checkout-item-name">{item.name}</div>
                  <div className="qty-controls">
                    <button onClick={() => {
                      if (item.quantity === 1) removeFromCart(item.id);
                      else updateQuantity(item.id, -1);
                    }}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                  <div className="checkout-item-price">₹ {price * item.quantity}</div>
                </div>
              );
            })}
          </div>

          <div className="bill-details">
            <h4>Bill details</h4>
            <div className="bill-row">
              <span>Item Total</span>
              <span>₹ {itemTotal}</span>
            </div>
            <div className="bill-row">
              <span>Delivery Fee | 3.0 kms</span>
              <span>₹ {deliveryFee}</span>
            </div>
            <div className="bill-row">
              <span>Platform fee</span>
              <span>₹ {platformFee}</span>
            </div>
            <div className="bill-row">
              <span>GST and Restaurant Charges</span>
              <span>₹ {gst}</span>
            </div>
          </div>
          <div className="grand-total">
            <span>TO PAY</span>
            <span>₹ {grandTotal}</span>
          </div>
        </div>
        
        <div className="review-warning">
          <p><strong>Review your order and address details to avoid cancellations</strong></p>
          <p><span className="text-red">Note:</span> If you cancel within 60 seconds of placing your order, a 100% refund will be issued. No refund for cancellations made after 60 seconds.</p>
          <p>Avoid cancellation as it leads to food wastage.</p>
        </div>
      </div>
    </div>
  );
}

export default Cart;

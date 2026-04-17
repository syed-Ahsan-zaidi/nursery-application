import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "../store/CartSlice";

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => total + item.cost * item.quantity, 0);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({ name: item.name, quantity: item.quantity - 1 }),
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <h2>Your Shopping Cart</h2>
        <p>Your cart is empty. Browse plants to add your favorites.</p>
        <button onClick={onContinueShopping}>Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>
      <div className="cart-total">Total Amount: ${calculateTotalAmount()}</div>
      {cart.map((item) => (
        <div className="cart-item" key={item.name}>
          <img src={item.image} alt={item.name} />
          <div className="item-details">
            <h3>{item.name}</h3>
            <p>Unit Price: ${item.cost}</p>
            <div className="quantity-controls">
              <button onClick={() => handleDecrement(item)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => handleIncrement(item)}>+</button>
            </div>
            <p>Subtotal: ${item.cost * item.quantity}</p>
            <button
              className="delete-button"
              onClick={() => dispatch(removeItem(item.name))}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
      <div className="cart-buttons">
        <button onClick={onContinueShopping}>Continue Shopping</button>
        <button
          className="checkout-button"
          onClick={() => alert("Checkout Coming Soon!")}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;

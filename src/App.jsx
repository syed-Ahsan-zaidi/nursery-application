import React, { useState } from "react";
import { useSelector } from "react-redux";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import AboutUs from "./components/AboutUs";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const renderPage = () => {
    switch (currentPage) {
      case "products":
        return <ProductList />;
      case "cart":
        return (
          <CartItem onContinueShopping={() => setCurrentPage("products")} />
        );
      case "about":
        return <AboutUs />;
      default:
        return (
          <div className="landing-page">
            <div className="landing-page-content">
              <h1>Welcome To Paradise Nursery</h1>
              <p>Where Green Meets Serenity</p>
              <button
                className="get-started-btn"
                onClick={() => setCurrentPage("products")}
              >
                Get Started
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="app-shell">
      {currentPage !== "home" && (
        <nav className="navbar">
          <div className="logo">Paradise Nursery</div>
          <div className="nav-links">
            <button onClick={() => setCurrentPage("home")}>Home</button>
            <button onClick={() => setCurrentPage("products")}>Plants</button>
            <button onClick={() => setCurrentPage("cart")}>Cart</button>
            <button onClick={() => setCurrentPage("about")}>About</button>
            <button
              className="cart-icon"
              onClick={() => setCurrentPage("cart")}
            >
              🛒
              <span className="cart-count">{totalItems}</span>
            </button>
          </div>
        </nav>
      )}
      {renderPage()}
    </div>
  );
}

export default App;

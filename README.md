# Paradise Nursery - Shopping Cart Application

A modern React application for an online plant shop built with Vite and Redux Toolkit.

## Project Description

Paradise Nursery is a dynamic e-commerce experience that allows users to:

- browse houseplants grouped into categories,
- view plant thumbnails, names, descriptions, and prices,
- add products to a shopping cart,
- manage cart item quantities,
- remove items from the cart,
- see real-time pricing updates,
- continue shopping after viewing the cart,
- and review company details on an About page.

## Key Features

- **Landing Page** with company branding and a "Get Started" button
- **Product Listing Page** with 3 categories and 6 unique plants per category
- **Add to Cart Buttons** that disable after adding an item
- **Dynamic Cart Counter** shown in the navigation bar
- **Cart Page** with quantity controls, subtotals, total amount, delete option, and "Checkout Coming Soon" action
- **About Page** for company details
- **Redux State Management** using `@reduxjs/toolkit`

## Important Files

- `README.md` — project overview and requirement summary
- `src/App.jsx` — application layout, landing page, and navigation
- `src/App.css` — global styles and landing page background
- `src/store/CartSlice.jsx` — Redux slice for cart state and actions
- `src/components/ProductList.jsx` — product catalog and add-to-cart functionality
- `src/components/CartItem.jsx` — shopping cart page and quantity management
- `src/components/AboutUs.jsx` — company details page
- `src/main.jsx` — React app entry point and Redux provider setup

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Built With

- React
- Vite
- Redux Toolkit
- CSS
"# nursery-application" 

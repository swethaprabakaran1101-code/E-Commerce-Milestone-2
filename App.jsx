
import { useState, useEffect } from 'react';
import './App.css';

import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

import { ProductListing } from './components/productListing';
import { ProductDetails } from './components/ProductDetails';
import { Cart } from './components/cart';

function App() {

    const [categories, setCategories] = useState([]);
    const [cartItems, setCartItems] = useState([]);

    // Fetch product categories
    useEffect(() => {

        fetch("https://fakestoreapi.com/products/categories")
            .then(response => response.json())
            .then(data => setCategories(data))
            .catch(error => console.error("Error fetching categories:", error));

    }, []);

    // Calculate total cart quantity
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (

        <BrowserRouter>

            {/* HEADER */}
            <header>

                <h1>E-Commerce</h1>

                <div>
                    <Link to="/cart" className="cart-link">
                        🛒 Cart ({cartCount})
                    </Link>
                </div>

            </header>

            {/* NAVIGATION */}
            <nav>

                <Link to="/">
                    Home
                </Link>

                {categories.map(category => (

                    <Link
                        key={category}
                        to={`/categories/${category}`}
                    >
                        {category}
                    </Link>

                ))}

            </nav>

            {/* ROUTES */}
            <Routes>

                <Route
                    path="/"
                    element={<ProductListing />}
                />

                <Route
                    path="/categories/:category"
                    element={<ProductListing />}
                />

                <Route
                    path="/product/:id"
                    element={
                        <ProductDetails
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                        />
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <Cart
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                        />
                    }
                />

            </Routes>

            {/* FOOTER */}
            <footer>
                <p>© 2026 E-Commerce. All Rights Reserved.</p>
            </footer>

        </BrowserRouter>

    );
}

export default App;

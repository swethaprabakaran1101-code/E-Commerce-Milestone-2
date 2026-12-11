
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export const ProductDetails = ({ cartItems, setCartItems }) => {

    const [product, setProduct] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const params = useParams();

    // Fetch product details
    useEffect(() => {

        setLoading(true);
        setError("");
        setProduct({});

        fetch(`https://fakestoreapi.com/products/${params.id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Product not found");
                }

                return response.json();
            })
            .then(data => {
                setProduct(data);
            })
            .catch(error => {
                console.error(error);
                setError("Unable to load product details.");
            })
            .finally(() => {
                setLoading(false);
            });

    }, [params.id]);

    // Add product to cart
    const addTocart = (product) => {

        const existingItem = cartItems.find(
            item => item.id === product.id
        );

        if (existingItem) {

            setCartItems(
                cartItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );

        } else {

            setCartItems([
                ...cartItems,
                { ...product, quantity: 1 }
            ]);

        }
    };

    // Loading
    if (loading) {
        return <h2 className="loading">Loading Product...</h2>;
    }

    // Error
    if (error || !product.id) {
        return <h2 className="loading">{error || "Product not found!"}</h2>;
    }

    const existingItem = cartItems.find(
        item => item.id === product.id
    );

    return (

        <div className="pdetails">

            {/* Product Image */}
            <div className="product-image">

                <img
                    src={product.image}
                    alt={product.title}
                />

            </div>

            {/* Product Information */}
            <div className="product-info">

                <h2 className="title">
                    {product.title}
                </h2>

                <p className="category">
                    Category: {product.category}
                </p>

                <p className="description">
                    {product.description}
                </p>

                <p className="price">
                    Price: ${product.price.toFixed(2)}
                </p>

                {/* Rating */}
                <div className="rating">

                    <p>
                        ⭐ Rating: {product.rating?.rate}
                    </p>

                    <p>
                        Reviews: {product.rating?.count}
                    </p>

                </div>

                {/* Add to Cart */}
                <button
                    className="cart-btn"
                    onClick={() => addTocart(product)}
                >
                    {existingItem
                        ? `Add More (${existingItem.quantity} in Cart)`
                        : "Add to Cart"
                    }
                </button>

                <Link to="/" className="back-link">
                    ← Continue Shopping
                </Link>

            </div>

        </div>

    );
};

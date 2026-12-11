
import { Link } from "react-router-dom";

export const Cart = ({ cartItems, setCartItems }) => {

    // Increase quantity
    const increaseQuantity = (id) => {
        setCartItems(
            cartItems.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    // Decrease quantity
    const decreaseQuantity = (id) => {
        setCartItems(
            cartItems
                .map(item =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    };

    // Remove product
    const removeItem = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    // Calculate total
    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="cart-container">

            <h1 className="cart-heading">My Shopping Cart</h1>

            {cartItems.length === 0 ? (

                <div className="empty-cart">
                    <h2>Your Cart is Empty!</h2>
                    <p>Looks like you haven't added any products yet.</p>

                    <Link to="/" className="shop-btn">
                        Continue Shopping
                    </Link>
                </div>

            ) : (

                <>
                    <div className="table-wrapper">
                        <table className="cart-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Subtotal</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {cartItems.map(item => (

                                    <tr key={item.id}>

                                        <td>{item.id}</td>

                                        <td className="cart-product">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                            />
                                            <span>{item.title}</span>
                                        </td>

                                        <td>
                                            ${item.price.toFixed(2)}
                                        </td>

                                        <td>
                                            <div className="quantity-control">

                                                <button
                                                    onClick={() => decreaseQuantity(item.id)}
                                                >
                                                    -
                                                </button>

                                                <span>{item.quantity}</span>

                                                <button
                                                    onClick={() => increaseQuantity(item.id)}
                                                >
                                                    +
                                                </button>

                                            </div>
                                        </td>

                                        <td>
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </td>

                                        <td>
                                            <button
                                                className="remove-btn"
                                                onClick={() => removeItem(item.id)}
                                            >
                                                Remove
                                            </button>
                                        </td>

                                    </tr>

                                ))}
                            </tbody>

                        </table>
                    </div>

                    <div className="cart-summary">

                        <h2>
                            Grand Total: ${total.toFixed(2)}
                        </h2>

                        <Link to="/" className="shop-btn">
                            Continue Shopping
                        </Link>

                    </div>
                </>

            )}

        </div>
    );
};

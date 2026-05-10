import { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
  const [cart, setCart] = useState([]);

const checkout = async () => {
  try {
    await axios.post("http://localhost:5000/api/orders/place", {
      userId: "user123",
    });

    alert("Order placed successfully 🎉");

    setCart([]); // clear UI
  } catch (err) {
    alert("Error placing order");
  }
};

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    const res = await axios.get("http://localhost:5000/api/cart/user123");
    setCart(res.data);
  };

  const removeItem = async (id) => {
    await axios.delete(`http://localhost:5000/api/cart/${id}`);
    setCart(cart.filter((item) => item._id !== id));
  };

  const updateQuantity = async (id, newQty) => {
  if (newQty < 1) return;

  try {
    const res = await axios.put(
      `http://localhost:5000/api/cart/update/${id}`,
      { quantity: newQty }
    );

    // ✅ update state directly (no reload)
    setCart((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, quantity: res.data.quantity } : item
      )
    );

  } catch (err) {
    console.error(err);
  }
};

  // 💰 total
    // 👉 ADD HERE (before return)
  const total = cart.reduce((sum, item) => {
    if (!item.product) return sum;

    const price = Number(item.product.price) || 0;
    const qty = Number(item.quantity) || 1;

    return sum + price * qty;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-2xl font-bold mb-6">My Cart 🛒</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => {
              if (!item.product) return null;

              return (
                <div key={item._id} className="bg-white p-4 rounded shadow flex justify-between items-center">

                  <div className="flex gap-4">
                    <img
                      src={item.product.image}
                      className="w-20 h-20 object-cover rounded"
                    />

                    <div>
                      <h2 className="font-bold">{item.product.name}</h2>
                      <p>₹{item.product.price}</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity - 1)
                      }
                      className="px-3 bg-gray-300 rounded"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity + 1)
                      }
                      className="px-3 bg-gray-300 rounded"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Remove
                  </button>

                </div>
              );
            })}
          </div>

          {/* TOTAL */}
          <div className="mt-6 bg-white p-4 rounded shadow text-right">
            <h2 className="text-xl font-bold">Total: ₹{total}</h2>
          </div>
        </>

        
      )}
      <div className="mt-6 bg-white p-4 rounded shadow text-right">
  <h2 className="text-xl font-bold mb-3">Total: ₹{total}</h2>

  <button
    onClick={checkout}
    className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
  >
    Checkout
  </button>
</div>

    </div>
  );
}

export default Cart;
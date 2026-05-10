import { useEffect, useState } from "react";
import axios from "axios";
import { FaShoppingCart } from "react-icons/fa";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  const fetchCart = async () => {
  const res = await axios.get("http://localhost:5000/api/cart/user123");
  setCartCount(res.data.length);
};

  const handleLogout = () => {
  localStorage.clear();
  window.location.href = "/";
};

const addToCart = async (productId) => {
  await axios.post("http://localhost:5000/api/cart/add", {
    userId: "user123",
    productId,
  });

  setCartCount((prev) => prev + 1);
};

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role === "admin") {
      window.location.href = "/admin-dashboard";
    }

    fetchProducts();
    fetchCart();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="flex justify-between items-center mb-6">
  <h1 className="text-2xl font-bold">User Panel 🛒</h1>

  <div className="flex items-center gap-6">

    {/* 🛒 CART ICON (ADD HERE) */}
    <div
      onClick={() => window.location.href = "/cart"}
      className="relative cursor-pointer"
    >
      <FaShoppingCart size={24} />

      {/* count badge */}
      <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full">
        {cartCount}
      </span>
    </div>

    {/* Logout */}
    <button
      onClick={handleLogout}
      className="bg-red-500 text-white px-4 py-2 rounded-lg"
    >
      Logout
    </button>

  </div>
</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p._id}
            className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition flex flex-col max-w-xs mx-auto"
          >
            {/* Image */}
            <div className="w-full aspect-square overflow-hidden rounded-lg bg-gray-100">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover hover:scale-105 transition"
              />
            </div>

            {/* Content */}
            <div className="mt-3 flex flex-col grow">
              <h2 className="text-lg font-semibold">{p.name}</h2>
              <p className="text-gray-600">₹{p.price}</p>

             <button
    onClick={() => addToCart(p._id)}
    className="mt-3 bg-blue-500 text-white py-2 rounded"
  >
   Add to Cart
     </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
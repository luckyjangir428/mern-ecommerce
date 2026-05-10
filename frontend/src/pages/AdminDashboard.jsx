import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });

  const handleLogout = () => {
  localStorage.clear();
  window.location.href = "/";
};

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "admin") {
      window.location.href = "/dashboard";
    }

    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  const handleChange = (e) => {
    setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
  };

  const addProduct = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/products/add",
        {
          name: newProduct.name,
          price: Number(newProduct.price),
          image: newProduct.image,
        }
      );

      setProducts([...products, res.data]);
      setNewProduct({ name: "", price: "", image: "" });
    } catch (err) {
      alert("Error adding product");
    }
  };

  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    setProducts(products.filter((p) => p._id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="flex justify-between items-center mb-6">
  <h1 className="text-2xl font-bold">Admin Panel 👨‍💼</h1>

  <button
    onClick={handleLogout}
    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
  >
    Logout
  </button>
</div>

      {/* Add Product */}
      <form
        onSubmit={addProduct}
        className="bg-white p-4 rounded-xl shadow mb-6 flex flex-col md:flex-row gap-4"
      >
        <input
          name="name"
          value={newProduct.name}
          onChange={handleChange}
          placeholder="Product Name"
          className="border p-2 rounded w-full"
        />

        <input
          name="price"
          value={newProduct.price}
          onChange={handleChange}
          placeholder="Price"
          className="border p-2 rounded w-full"
        />

        <input
          name="image"
          value={newProduct.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="border p-2 rounded w-full"
        />

        <button className="bg-green-500 text-white px-6 rounded">
          Add
        </button>
      </form>

      {/* Products */}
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
                onClick={() => deleteProduct(p._id)}
                className="mt-3 bg-red-500 text-white py-2 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
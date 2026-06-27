import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    loadProducts("", "All", "");
  }, []);

  const loadProducts = async (searchText, categoryValue, sortValue) => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/products",
        {
          params: {
            search: searchText,
            category: categoryValue,
            sortBy: sortValue
          }
        }
      );
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearch(value);
    loadProducts(value, category, sortBy);
  };

  const handleCategory = (event) => {
    const value = event.target.value;
    setCategory(value);
    loadProducts(search, value, sortBy);
  };

  const handleSort = (event) => {
    const value = event.target.value;
    setSortBy(value);
    loadProducts(search, category, value);
  };

  const addToCart = async (productId) => {
    if (!user) {
      alert("Please login first to add items to cart.");
      return;
    }
    try {
      await axios.post(
        "http://localhost:5000/api/cart",
        {
          userId: user._id,
          productId: productId,
          quantity: 1
        }
      );
      alert("Product Added To Cart!");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Products</h2>
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={handleSearch}
          style={{
            width: "250px",
            padding: "10px",
            marginRight: "15px"
          }}
        />
        <select
          value={category}
          onChange={handleCategory}
          style={{
            padding: "10px",
            marginRight: "15px"
          }}
        >
          <option>All</option>
          <option>Mobiles</option>
          <option>Laptops</option>
          <option>Electronics</option>
          <option>Wearables</option>
          <option>Fashion</option>
          <option>Footwear</option>
          <option>Accessories</option>
        </select>
        <select
          value={sortBy}
          onChange={handleSort}
          style={{
            padding: "10px"
          }}
        >
          <option value="">Sort By</option>
          <option value="priceLowToHigh">Price: Low to High</option>
          <option value="priceHighToLow">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="name">Product Name</option>
        </select>
      </div>
      <div className="products">
        {products.map(product => (
          <Link
            to={`/products/${product._id}`}
            className="product-link"
            key={product._id}
          >
            <div className="product">
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>Brand:</strong> {product.brand}</p>
              <p><strong>Price:</strong> ₹ {product.price}</p>
              <p><strong>Rating:</strong> ⭐ {product.rating}</p>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(product._id);
                }}
              >
                Add To Cart
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Products;

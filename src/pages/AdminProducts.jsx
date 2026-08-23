import { useEffect, useState } from "react";
import API from "../services/api";
import "./AdminProducts.css";

function AdminProducts() {
    const [products, setProducts] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        category: "",
        shade: "",
        price: "",
        stock: "",
        description: "",
        image: null
    });

    const [loading, setLoading] = useState(false);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);

    // ==========================================
    // LOAD PRODUCTS
    // ==========================================

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoadingProducts(true);

            const response = await API.get("/api/products");

            console.log("PRODUCTS RESPONSE:", response.data);

            const data = response.data;

            const productList =
                Array.isArray(data)
                    ? data
                    : data?.products ||
                      data?.data?.products ||
                      data?.data ||
                      data?.items ||
                      [];

            setProducts(
                Array.isArray(productList)
                    ? productList
                    : []
            );
        } catch (error) {
            console.error(
                "FETCH PRODUCTS ERROR:",
                error.response?.data || error
            );

            alert("Failed to load products");
        } finally {
            setLoadingProducts(false);
        }
    };

    // ==========================================
    // HANDLE INPUT
    // ==========================================

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if (name === "image") {
            setFormData((previous) => ({
                ...previous,
                image:
                    files && files.length > 0
                        ? files[0]
                        : null
            }));
        } else {
            setFormData((previous) => ({
                ...previous,
                [name]: value
            }));
        }
    };

    // ==========================================
    // ADD PRODUCT
    // ==========================================

    const addProduct = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                return;
            }

            const data = new FormData();

            data.append("name", formData.name);
            data.append("category", formData.category);
            data.append("shade", formData.shade);
            data.append("price", formData.price);
            data.append("stock", formData.stock);
            data.append("description", formData.description);

            if (formData.image) {
                data.append("image", formData.image);
            }

            const response = await API.post(
                "/api/products",
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log(
                "ADD PRODUCT RESPONSE:",
                response.data
            );

            if (response.data?.success) {
                alert("Product Added Successfully 💖");

                setFormData({
                    name: "",
                    category: "",
                    shade: "",
                    price: "",
                    stock: "",
                    description: "",
                    image: null
                });

                const fileInput =
                    document.getElementById(
                        "product-image"
                    );

                if (fileInput) {
                    fileInput.value = "";
                }

                setShowAddForm(false);

                await fetchProducts();
            } else {
                alert(
                    response.data?.message ||
                    "Add Product Failed"
                );
            }
        } catch (error) {
            console.error(
                "ADD PRODUCT ERROR:",
                error.response?.data || error
            );

            alert(
                error.response?.data?.message ||
                "Add Product Failed"
            );
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // DELETE PRODUCT
    // ==========================================

    const deleteProduct = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                return;
            }

            const response = await API.delete(
                `/api/products/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data?.success) {
                alert("Product Deleted Successfully");

                fetchProducts();
            } else {
                alert(
                    response.data?.message ||
                    "Delete Failed"
                );
            }
        } catch (error) {
            console.error(
                "DELETE PRODUCT ERROR:",
                error.response?.data || error
            );

            alert(
                error.response?.data?.message ||
                "Delete Failed"
            );
        }
    };

    // ==========================================
    // IMAGE URL
    // ==========================================

    const getImageUrl = (image) => {
        if (!image) {
            return "/placeholder.jpg";
        }

        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {
            return image;
        }

        return `http://localhost:3000/uploads/${image}`;
    };

    // ==========================================
    // PAGE
    // ==========================================

    return (
        <div className="admin-products-page">

            {/* ======================================
                HEADER
            ====================================== */}

            <section className="admin-products-header">

                <div className="admin-products-title">

                    <span className="admin-products-mini">
                        ✨ GLOW BEAUTY ADMIN PANEL
                    </span>

                    <h1>
                        Manage Products
                    </h1>

                    <p>
                        Add, manage and organize your
                        beauty products easily.
                    </p>

                </div>

                <div className="admin-products-header-right">

                    <div className="total-products-box">

                        <span>
                            💄
                        </span>

                        <div>
                            <strong>
                                {products.length}
                            </strong>

                            <small>
                                Total Products
                            </small>
                        </div>

                    </div>

                    <button
                        type="button"
                        className="add-product-main-btn"
                        onClick={() =>
                            setShowAddForm(true)
                        }
                    >
                        <span>
                            ＋
                        </span>
                        Add Product
                    </button>

                </div>

            </section>


            {/* ======================================
                ADD PRODUCT FORM
            ====================================== */}

            {showAddForm && (
                <section className="add-product-section">

                    <div className="add-product-card">

                        <div className="add-product-card-header">

                            <div>

                                <span>
                                    NEW PRODUCT
                                </span>

                                <h2>
                                    Add New Product
                                </h2>

                                <p>
                                    Enter product information
                                    and upload its image.
                                </p>

                            </div>

                            <button
                                type="button"
                                className="close-form-btn"
                                onClick={() =>
                                    setShowAddForm(false)
                                }
                            >
                                ✕
                            </button>

                        </div>


                        <form
                            className="admin-product-form"
                            onSubmit={addProduct}
                        >

                            <div className="form-grid">

                                {/* NAME */}

                                <div className="admin-form-group">

                                    <label>
                                        Product Name *
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="e.g. Matte Lipstick"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* CATEGORY */}

                                <div className="admin-form-group">

                                    <label>
                                        Category *
                                    </label>

                                    <input
                                        type="text"
                                        name="category"
                                        placeholder="e.g. Lipstick"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* SHADE */}

                                <div className="admin-form-group">

                                    <label>
                                        Shade
                                    </label>

                                    <input
                                        type="text"
                                        name="shade"
                                        placeholder="e.g. Ruby Red"
                                        value={formData.shade}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* PRICE */}

                                <div className="admin-form-group">

                                    <label>
                                        Price *
                                    </label>

                                    <input
                                        type="number"
                                        name="price"
                                        min="0"
                                        placeholder="Enter price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* STOCK */}

                                <div className="admin-form-group">

                                    <label>
                                        Stock *
                                    </label>

                                    <input
                                        type="number"
                                        name="stock"
                                        min="0"
                                        placeholder="Enter stock quantity"
                                        value={formData.stock}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* IMAGE */}

                                <div className="admin-form-group">

                                    <label>
                                        Product Image
                                    </label>

                                    <input
                                        id="product-image"
                                        type="file"
                                        name="image"
                                        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                                        onChange={handleChange}
                                    />

                                    {formData.image && (
                                        <div className="selected-image-name">
                                            📷 {formData.image.name}
                                        </div>
                                    )}

                                </div>

                            </div>


                            {/* DESCRIPTION */}

                            <div className="admin-form-group">

                                <label>
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    placeholder="Enter product description..."
                                    value={formData.description}
                                    onChange={handleChange}
                                />

                            </div>


                            {/* ACTIONS */}

                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="cancel-product-btn"
                                    onClick={() =>
                                        setShowAddForm(false)
                                    }
                                    disabled={loading}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="save-product-btn"
                                    disabled={loading}
                                >
                                    {loading
                                        ? "Adding Product..."
                                        : "💾 Add Product"}
                                </button>

                            </div>

                        </form>

                    </div>

                </section>
            )}


            {/* ======================================
                PRODUCTS LIST
            ====================================== */}

            <section className="admin-products-list-section">

                <div className="products-list-heading">

                    <div>

                        <span>
                            YOUR COLLECTION
                        </span>

                        <h2>
                            All Products
                        </h2>

                        <p>
                            {products.length}{" "}
                            {products.length === 1
                                ? "product"
                                : "products"}{" "}
                            available
                        </p>

                    </div>

                    {!showAddForm && (
                        <button
                            type="button"
                            className="small-add-product-btn"
                            onClick={() =>
                                setShowAddForm(true)
                            }
                        >
                            ＋ Add Product
                        </button>
                    )}

                </div>


                {/* ======================================
                    LOADING
                ====================================== */}

                {loadingProducts ? (

                    <div className="admin-products-empty">

                        <div className="empty-icon">
                            ✨
                        </div>

                        <h3>
                            Loading Products...
                        </h3>

                        <p>
                            Please wait while we load
                            your products.
                        </p>

                    </div>

                ) : products.length === 0 ? (

                    /* ======================================
                       EMPTY
                    ====================================== */

                    <div className="admin-products-empty">

                        <div className="empty-icon">
                            💄
                        </div>

                        <h3>
                            No Products Found
                        </h3>

                        <p>
                            Start adding products to
                            your Glow Beauty store.
                        </p>

                        <button
                            type="button"
                            onClick={() =>
                                setShowAddForm(true)
                            }
                        >
                            ＋ Add First Product
                        </button>

                    </div>

                ) : (

                    /* ======================================
                       PRODUCT GRID
                    ====================================== */

                    <div className="admin-products-grid">

                        {products.map((product) => {

                            const price =
                                Number(product.price) || 0;

                            return (
                                <article
                                    className="admin-product-card"
                                    key={product.id}
                                >

                                    {/* IMAGE */}

                                    <div className="admin-product-image">

                                        <img
                                            src={getImageUrl(
                                                product.image
                                            )}
                                            alt={
                                                product.name
                                            }
                                            onError={(e) => {

                                                e.currentTarget.onerror =
                                                    null;

                                                e.currentTarget.src =
                                                    "/placeholder.jpg";

                                            }}
                                        />

                                        <span className="product-stock-badge">
                                            {product.stock > 0
                                                ? `${product.stock} in stock`
                                                : "Out of stock"}
                                        </span>

                                    </div>


                                    {/* CONTENT */}

                                    <div className="admin-product-content">

                                        <span className="admin-product-category">
                                            {product.category ||
                                                "Beauty"}
                                        </span>

                                        <h3>
                                            {product.name}
                                        </h3>

                                        {product.shade && (
                                            <p className="admin-product-shade">
                                                Shade:{" "}
                                                <strong>
                                                    {product.shade}
                                                </strong>
                                            </p>
                                        )}

                                        <div className="admin-product-info">

                                            <strong>
                                                Rs.{" "}
                                                {price.toLocaleString(
                                                    "en-PK",
                                                    {
                                                        minimumFractionDigits: 2,
                                                        maximumFractionDigits: 2
                                                    }
                                                )}
                                            </strong>

                                            <span>
                                                Stock:{" "}
                                                {product.stock ?? 0}
                                            </span>

                                        </div>


                                        <button
                                            type="button"
                                            className="delete-product-btn"
                                            onClick={() =>
                                                deleteProduct(
                                                    product.id
                                                )
                                            }
                                        >
                                            🗑 Delete Product
                                        </button>

                                    </div>

                                </article>
                            );
                        })}

                    </div>

                )}

            </section>

        </div>
    );
}

export default AdminProducts;
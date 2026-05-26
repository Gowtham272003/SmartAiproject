import { useEffect, useState } from "react";
import API from "../services/api";

function Products() {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        fetchProducts();

    }, []);

    const fetchProducts = async () => {

        try {

            const response = await API.get("/products");

            console.log(response.data);

            setProducts(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    const deleteProduct = async (id) => {

        try {

            await API.delete(`/products/${id}`);

            fetchProducts();

        } catch (error) {

            console.log(error);
        }
    };

    const filteredProducts = products.filter((product) =>

        product.productName
            ?.toLowerCase()
            .includes(search.toLowerCase())
    );

    return (

        <div className="container mt-5">

            <h2>Products</h2>

            {/* SEARCH */}

            <input
                type="text"
                className="form-control mt-4"
                placeholder="Search Product"
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
            />

            {/* PRODUCTS */}

            <div className="row mt-4">

                {filteredProducts.map((product) => (

                    <div
                        className="col-md-4"
                        key={product.id}
                    >

                        <div className="card shadow p-4 mb-4">

                            <h4>
                                {product.productName}
                            </h4>

                            <h5 className="text-primary mt-2">
                                ₹ {product.price}
                            </h5>

                            <p className="mt-3">
                                {product.description}
                            </p>

                            <button
                                className="btn btn-danger"
                                onClick={() =>
                                    deleteProduct(product.id)
                                }
                            >
                                Delete Product
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Products;
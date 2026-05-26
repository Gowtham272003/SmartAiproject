import { useState } from "react";
import API from "../services/api";

function AddProduct() {

    const [product, setProduct] = useState({

        productName: "",
        price: "",
        description: ""

    });

    const addProduct = async () => {

        try {

            await API.post(
                "/products",
                product
            );

            alert("Product Added Successfully");

            setProduct({
                productName: "",
                price: "",
                description: ""
            });

        } catch(error) {

            console.log(error);

            alert("Failed To Add Product");
        }
    };

    return (

        <div className="container mt-5">

            <div className="card p-5 shadow">

                <h2>Add Product</h2>

                <input
                    type="text"
                    className="form-control mt-3"
                    placeholder="Product Name"
                    value={product.productName}
                    onChange={(e) =>
                        setProduct({
                            ...product,
                            productName: e.target.value
                        })
                    }
                />

                <input
                    type="number"
                    className="form-control mt-3"
                    placeholder="Price"
                    value={product.price}
                    onChange={(e) =>
                        setProduct({
                            ...product,
                            price: e.target.value
                        })
                    }
                />

                <textarea
                    className="form-control mt-3"
                    placeholder="Description"
                    value={product.description}
                    onChange={(e) =>
                        setProduct({
                            ...product,
                            description: e.target.value
                        })
                    }
                />

                <button
                    className="btn btn-primary mt-4"
                    onClick={addProduct}
                >
                    Add Product
                </button>

            </div>

        </div>
    );
}

export default AddProduct;
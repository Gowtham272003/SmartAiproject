import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const [productCount, setProductCount] = useState(0);

    const [userCount, setUserCount] = useState(0);

    const [chatCount, setChatCount] = useState(0);

    useEffect(() => {

        fetchCounts();

    }, []);

    const fetchCounts = async () => {

        try {

            // PRODUCT COUNT
            const products = await API.get(
                "/products/count"
            );

            // USER COUNT
            const users = await API.get(
                "/users/count"
            );

            // CHAT COUNT
            const chats = await API.get(
                "/chat/count"
            );

            setProductCount(products.data);

            setUserCount(users.data);

            setChatCount(chats.data);

        } catch(error) {

            console.log(error);
        }
    };

    // LOGOUT
    const logout = () => {

        localStorage.removeItem("user");

        navigate("/");
    };

    return (

        <div className="container mt-5">

            <h1 className="mb-5">
                Welcome, {user?.name}
            </h1>

            {/* ANALYTICS */}

            <div className="row">

                {/* PRODUCTS COUNT */}

                <div className="col-md-4">

                    <div className="card shadow p-4 text-center">

                        <h5>Total Products</h5>

                        <h2 className="text-primary mt-3">
                            {productCount}
                        </h2>

                    </div>

                </div>

                {/* USERS COUNT */}

                <div className="col-md-4">

                    <div className="card shadow p-4 text-center">

                        <h5>Total Users</h5>

                        <h2 className="text-success mt-3">
                            {userCount}
                        </h2>

                    </div>

                </div>

                {/* CHAT COUNT */}

                <div className="col-md-4">

                    <div className="card shadow p-4 text-center">

                        <h5>Total Chats</h5>

                        <h2 className="text-warning mt-3">
                            {chatCount}
                        </h2>

                    </div>

                </div>

            </div>

            {/* ACTION CARDS */}

            <div className="row mt-5">

                {/* PRODUCTS */}

                <div className="col-md-4 mt-4">

                    <div className="card shadow p-4 text-center">

                        <h3>Products</h3>

                        <p className="mt-3">
                            View all products
                        </p>

                        <button
                            className="btn btn-primary"
                            onClick={() =>
                                navigate("/products")
                            }
                        >
                            Open Products
                        </button>

                    </div>

                </div>

                {/* ADD PRODUCT */}

                <div className="col-md-4 mt-4">

                    <div className="card shadow p-4 text-center">

                        <h3>Add Product</h3>

                        <p className="mt-3">
                            Add new product
                        </p>

                        <button
                            className="btn btn-success"
                            onClick={() =>
                                navigate("/add-product")
                            }
                        >
                            Add Product
                        </button>

                    </div>

                </div>

                {/* AI CHAT */}

                <div className="col-md-4 mt-4">

                    <div className="card shadow p-4 text-center">

                        <h3>AI Chat</h3>

                        <p className="mt-3">
                            Chat with SmartPitch AI
                        </p>

                        <button
                            className="btn btn-warning"
                            onClick={() =>
                                navigate("/chat")
                            }
                        >
                            Open Chat
                        </button>

                    </div>

                </div>

                {/* CHAT HISTORY */}

                <div className="col-md-4 mt-4">

                    <div className="card shadow p-4 text-center">

                        <h3>Chat History</h3>

                        <p className="mt-3">
                            View previous chats
                        </p>

                        <button
                            className="btn btn-info"
                            onClick={() =>
                                navigate("/chat-history")
                            }
                        >
                            Open History
                        </button>

                    </div>

                </div>

                {/* LOGOUT */}

                <div className="col-md-4 mt-4">

                    <div className="card shadow p-4 text-center">

                        <h3>Logout</h3>

                        <p className="mt-3">
                            Logout securely
                        </p>

                        <button
                            className="btn btn-danger"
                            onClick={logout}
                        >
                            Logout
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
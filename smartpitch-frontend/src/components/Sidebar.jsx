import { Link } from "react-router-dom";

function Sidebar() {

    return (

        <div
            className="bg-dark text-white p-4"
            style={{
                width: "250px",
                minHeight: "100vh"
            }}
        >

            <h2 className="mb-4">
                SmartPitch AI
            </h2>

            <div className="d-grid gap-3">

                <Link
                    className="btn btn-outline-light"
                    to="/dashboard"
                >
                    Dashboard
                </Link>

                <Link
                    className="btn btn-outline-light"
                    to="/products"
                >
                    Products
                </Link>

                <Link
                    className="btn btn-outline-light"
                    to="/add-product"
                >
                    Add Product
                </Link>

                <Link
                    className="btn btn-outline-light"
                    to="/chat"
                >
                    AI Chat
                </Link>

                <Link
                    className="btn btn-outline-light"
                    to="/profile"
                >
                    Profile
                </Link>

            </div>

        </div>
    );
}

export default Sidebar;
import { useState } from "react";
import API from "../services/api";

function Register() {

    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        role: "USER"
    });

    const registerUser = async () => {

        await API.post("/users", user);

        alert("User Registered Successfully");
    };

    return (

        <div className="container mt-5">

            <div className="card p-4 shadow">

                <h2>Register</h2>

                <input
                    type="text"
                    className="form-control mt-3"
                    placeholder="Enter name"
                    onChange={(e) =>
                        setUser({ ...user, name: e.target.value })
                    }
                />

                <input
                    type="email"
                    className="form-control mt-3"
                    placeholder="Enter email"
                    onChange={(e) =>
                        setUser({ ...user, email: e.target.value })
                    }
                />

                <input
                    type="password"
                    className="form-control mt-3"
                    placeholder="Enter password"
                    onChange={(e) =>
                        setUser({ ...user, password: e.target.value })
                    }
                />

                <button
                    className="btn btn-primary mt-3"
                    onClick={registerUser}
                >
                    Register
                </button>

            </div>

        </div>
    );
}

export default Register;
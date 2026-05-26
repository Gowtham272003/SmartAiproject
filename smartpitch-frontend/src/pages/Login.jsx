import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const loginUser = async () => {

        try {

            const response = await API.post(
                "/users/login",
                loginData
            );

            console.log(response.data);

            if(response.data != null) {

                // SAVE USER
                localStorage.setItem(
                    "user",
                    JSON.stringify(response.data)
                );

                // REDIRECT TO DASHBOARD
                setTimeout(() => {

                    navigate("/dashboard");

                }, 300);

            } else {

                alert("Invalid Credentials");
            }

        } catch(error) {

            console.log(error);

            alert("Login Failed");
        }
    };

    return (

        <div className="container mt-5">

            <div className="card p-4 shadow">

                <h2 className="text-center mb-4">
                    SmartPitch AI Login
                </h2>

                <input
                    type="email"
                    className="form-control mt-3"
                    placeholder="Enter Email"
                    onChange={(e) =>
                        setLoginData({
                            ...loginData,
                            email: e.target.value
                        })
                    }
                />

                <input
                    type="password"
                    className="form-control mt-3"
                    placeholder="Enter Password"
                    onChange={(e) =>
                        setLoginData({
                            ...loginData,
                            password: e.target.value
                        })
                    }
                />

                <button
                    className="btn btn-success mt-4 w-100"
                    onClick={loginUser}
                >
                    Login
                </button>

            </div>

        </div>
    );
}

export default Login;
import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    return (

        <div
            style={{

                backgroundImage:
                    "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop')",

                backgroundSize: "cover",

                backgroundPosition: "center",

                backgroundRepeat: "no-repeat",

                height: "100vh",

                display: "flex",

                justifyContent: "center",

                alignItems: "center",

                flexDirection: "column",

                textAlign: "center"
            }}
        >

            <h1
                style={{

                    fontSize: "80px",

                    fontWeight: "bold",

                    color: "black",

                    textShadow: "2px 2px 10px white"
                }}
            >
                SmartPitch AI
            </h1>

            <p
                style={{

                    fontSize: "28px",

                    marginTop: "20px",

                    color: "black",

                    fontWeight: "600",

                    textShadow: "1px 1px 8px white"
                }}
            >
                AI Powered Intelligent Sales Assistant
            </p>

            {/* BUTTONS */}

            <div className="mt-5">

                <button
                    className="btn btn-primary btn-lg me-3"
                    onClick={() =>
                        navigate("/login")
                    }
                >
                    Login
                </button>

                <button
                    className="btn btn-success btn-lg"
                    onClick={() =>
                        navigate("/register")
                    }
                >
                    Register
                </button>

            </div>

        </div>
    );
}

export default Home;
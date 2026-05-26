function Profile() {

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    return (

        <div className="container mt-5">

            <div className="card p-5 shadow">

                <h1>
                    User Profile
                </h1>

                <hr />

                <h4>
                    Name: {user?.name}
                </h4>

                <h4 className="mt-3">
                    Email: {user?.email}
                </h4>

                <h4 className="mt-3">
                    Role: {user?.role}
                </h4>

            </div>

        </div>
    );
}

export default Profile;
import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        navigate("/");

    };

    return (

        <nav
            className="navbar navbar-expand-lg navbar-dark bg-primary shadow"
        >

            <div className="container-fluid">

                <span className="navbar-brand fw-bold">
                    🏥 Smart Appointment System
                </span>

                <div className="d-flex">

                    <button
                        className="btn btn-light"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;
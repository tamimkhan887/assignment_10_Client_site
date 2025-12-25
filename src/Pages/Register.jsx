import { useNavigate } from "react-router-dom";
import icon from "../assets/sculpture_6749585.png"
import Swal from "sweetalert2";
import { useContext } from "react";
import AuthContext from "../Providers/Authcontext";
const Register = () => {
    const { createUser, updateUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const handleHome = () => {
        navigate("/");
    }
    const handleLogin = () => {
        navigate("/login")
    }
    const handleForm = (event) => {
        event.preventDefault();
        const form = event.target;
        const name = form.name.value;
        const email = form.email.value;
        const photoUrl = form.photo.value;
        const password = form.password.value;
        if (!/[A-Z]/.test(password)) {
            Swal.fire({
                icon: "error",
                title: "Invalid",
                text: "Password must have at least one Uppercase letter",
            });
            return;
        }
        if (!/[a-z]/.test(password)) {
            Swal.fire({
                icon: "error",
                title: "Invalid",
                text: "Password must have at least one Lowercase letter",
            })
            return;
        }
        if (password.length < 6) {
            Swal.fire({
                icon: "error",
                title: "Invalid",
                text: "Password must be at least 6 characters long",
            })
            return;
        }
        createUser(email, password)
            .then(() => {
                updateUser(name, photoUrl)
                    .then(() => {
                        Swal.fire({
                            title: "User Registration Complete",
                            icon: "success",
                            draggable: true
                        });
                        form.reset();
                    })
                    .catch(err =>{
                        console.log(err)
                    })
            })
            .catch(err => {
                console.log(err)
            })
        
    }
    return (
        <div className="my-10 flex justify-center items-center">
            <div className="w-full mx-10 md:mx-0 md:max-w-1/2 p-4 border rounded-xl shadow">

                <div onClick={handleHome} className="flex gap-1 items-center justify-start mb-2 cursor-pointer">
                    <img src={icon} alt="Icon of website" className="h-5" />
                    <h3 className="text-sm font-bold text-cyan-500">Sculptery</h3>
                </div>

                <h2 className="text-xl font-bold text-left mb-3">Register</h2>

                <form onSubmit={handleForm}>
                    <fieldset className="fieldset">
                        <p className="label ml-3">Enter Your Name</p>
                        <input type="text" placeholder="Name" name="name" className="input input-info -mt-1 h-10 text-xs w-full" required />
                    </fieldset>

                    <fieldset className="fieldset">
                        <p className="label ml-3">Enter Your Email</p>
                        <input type="email" name="email" placeholder="Email" className="input input-info -mt-1 h-10 text-xs w-full" required />
                    </fieldset>

                    <fieldset className="fieldset">
                        <p className="label ml-3">Enter photoURL</p>
                        <input type="text" name="photo" placeholder="photoURL" className="input input-info -mt-1 h-10 text-xs w-full" required />
                    </fieldset>

                    <fieldset className="fieldset">
                        <p className="label ml-3">Enter Password</p>
                        <input type="text" name="password" placeholder="Password" className="input input-info -mt-1 h-10 text-xs w-full" required />
                    </fieldset>

                    <input type="submit" value="Register" className="btn w-full btn-info btn-soft mt-3" />
                </form>
                <p className="text-center mt-4">Already Have an account? <span onClick={handleLogin} className="text-cyan-700 font-bold link cursor-pointer">Sign In</span> </p>
            </div>
        </div>
    );
};

export default Register;

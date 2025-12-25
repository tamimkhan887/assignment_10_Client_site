import { useLocation, useNavigate } from 'react-router-dom';
import icon from "../assets/sculpture_6749585.png"
import Swal from 'sweetalert2';
import { FcGoogle } from "react-icons/fc";
import { ImGithub } from "react-icons/im";
import { useContext } from 'react';
import AuthContext from '../Providers/Authcontext';

const Login = () => {
    const navigate = useNavigate();
    const { signInUser, signInwithGoogle, signInWithGithub } = useContext(AuthContext);
    const handleHome = () => {
        navigate("/");
    }
    const handleRegister = () => {
        navigate("/register")
    }
    const location = useLocation();
    const { state } = location;
    const handleForm = (event) => {
        event.preventDefault();
        const form = event.target;
        const email = form.email.value;
        const password = form.password.value;
        signInUser(email, password)
            .then((res) => {
                Swal.fire({
                    title: "User Login Successful",
                    icon: "success",
                    draggable: true
                });
                console.log(res.user);
                navigate(state ? state : "/")
                form.reset();
            })
            .catch(err => {
                Swal.fire({
                    icon: "error",
                    title: "Invalid",
                    text: `${err.code}`,
                });
            })
    }

    const handleGoogleSignIn = () => {
        signInwithGoogle()
            .then((result) => {
                if (result.user) {
                    Swal.fire({
                        title: "User Login Successful",
                        icon: "success",
                        draggable: true
                    });
                    navigate(state ? state : "/")
                }
            })
            .catch(err => {
                Swal.fire({
                    icon: "error",
                    title: "Invalid",
                    text: `${err.code}`,
                });
            })
    }
    const handleGithubLogIn = () => {
        signInWithGithub()
            .then((result) => {
                if (result.user) {
                    Swal.fire({
                        title: "User Login Successful",
                        icon: "success",
                        draggable: true
                    });
                    navigate(state? state : "/")
                }
            })
            .catch(err => {
                Swal.fire({
                    icon: "error",
                    title: "Invalid",
                    text: `${err.code}`,
                });
            })
    }
    return (
        <div className="mt-10 flex justify-center items-center">
            <div className="w-full mx-10 md:mx-0 md:max-w-2/3 p-4 border rounded-xl shadow">

                <div onClick={handleHome} className="flex gap-1 items-center justify-start mb-2 cursor-pointer">
                    <img src={icon} alt="Icon of website" className="h-5" />
                    <h3 className="text-sm font-bold text-cyan-500">Sculptery</h3>
                </div>

                <h2 className="text-xl font-bold text-left mb-3">LogIn</h2>

                <form onSubmit={handleForm}>
                    <fieldset className="fieldset">
                        <p className="label ml-3">Enter Your Email</p>
                        <input type="email" name="email" placeholder="Email" className="input input-info -mt-1 h-10 text-xs w-full" required />
                    </fieldset>
                    <fieldset className="fieldset">
                        <p className="label ml-3">Enter Password</p>
                        <input type="text" name="password" placeholder="Password" className="input input-info -mt-1 h-10 text-xs w-full" required />
                    </fieldset>

                    <input type="submit" value="Log In" className="btn w-full btn-info btn-soft mt-3" />
                </form>
                <div className='md:flex justify-between gap-4 mt-4'>
                    <div onClick={handleGoogleSignIn} className='flex items-center justify-center gap-2 shadow p-2 rounded-xl w-full cursor-pointer'>
                        <FcGoogle size={30} />
                        <h3>Sign Up With Google</h3>
                    </div>
                    <div onClick={handleGithubLogIn} className='flex items-center justify-center gap-2 shadow p-2  rounded-xl w-full cursor-pointer'>
                        <ImGithub size={30} />
                        <h3>Sign Up With Github</h3>
                    </div>
                </div>
                <hr className='mt-4 text-gray-400' />
                <p className="text-center mt-2">Do not have an account? <span onClick={handleRegister} className="text-cyan-700 font-bold link cursor-pointer">Register</span> </p>
            </div>
        </div>
    );
};

export default Login;
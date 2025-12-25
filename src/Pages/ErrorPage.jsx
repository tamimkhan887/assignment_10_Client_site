import { useRouteError, useNavigate } from "react-router-dom";

const ErrorPage = () => {
    const error = useRouteError();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="max-w-md w-full bg-white shadow-lg rounded-2xl p-8 text-center">

                <h1 className="text-6xl font-extrabold text-red-500 mb-4">
                    {error?.status || "Oops!"}
                </h1>

                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                    Something went wrong
                </h2>

                <p className="text-gray-600 mb-6">
                    {error?.statusText || error?.message || "An unexpected error has occurred."}
                </p>

                <button
                    onClick={() => navigate("/")}
                    className="px-6 py-2 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition duration-300"
                >
                    Back to Home
                </button>

            </div>
        </div>
    );
};

export default ErrorPage;

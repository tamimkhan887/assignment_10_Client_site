import { Link } from "react-router-dom";

const CantfindAnyItem = () => {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">

            <img
                src="https://i.ibb.co.com/YFLgnVkb/9264822.jpg"
                className="w-48 mb-6"
            />

            <h2 className="text-3xl font-bold mb-3">
                No Craft Items Found
            </h2>

            <p className="text-gray-600 max-w-md mb-6">
                Create Your Own Craft Item. Art is a diverse range of human activity involving creative or imaginative talents that are intended to express emotions, ideas, or beauty.
                We Will Be Happy if you create For US
            </p>

            <div className="flex gap-4">
                <Link
                    to="/"
                    className="px-6 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
                >
                    Go Home
                </Link>

                <Link
                    to="/addCraftItem"
                    className="px-6 py-2 border border-gray-800 rounded hover:bg-gray-100"
                >
                    Add Craft Item
                </Link>
            </div>
        </div>
    );
};

export default CantfindAnyItem;

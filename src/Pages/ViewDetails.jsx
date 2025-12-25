import { useLoaderData } from "react-router-dom";

const ViewDetails = () => {
  const data = useLoaderData();

  const {
    itemName,
    subName,
    image,
    description,
    price,
    rating,
    processingTime,
    customization,
    stockStatus,
    email,
    userName
  } = data;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white shadow rounded-xl p-6">

        {/* Image Section */}
        <div>
          <img
            src={image}
            alt={itemName}
            className="w-full h-[350px] object-cover rounded-lg"
          />
        </div>

        {/* Details Section */}
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-3">{itemName}</h2>

            <p className="text-gray-500 mb-2">
              <span className="font-semibold">Category:</span> {subName}
            </p>

            <p className="text-gray-700 mb-4">{description}</p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <p>
                <span className="font-semibold">Price:</span> ৳{price}
              </p>
              <p>
                <span className="font-semibold">Rating:</span> {rating} ⭐
              </p>
              <p>
                <span className="font-semibold">Processing Time:</span> {processingTime}
              </p>
              <p>
                <span className="font-semibold">Customization:</span> {customization}
              </p>
              <p>
                <span className="font-semibold">Stock Status:</span> {stockStatus}
              </p>
            </div>
          </div>

          {/* Seller Info */}
          <div className="border-t pt-4 mt-4">
            <h3 className="text-lg font-semibold mb-2">Seller Information</h3>
            <p>
              <span className="font-semibold">Name:</span> {userName}
            </p>
            <p>
              <span className="font-semibold">Email:</span> {email}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDetails;

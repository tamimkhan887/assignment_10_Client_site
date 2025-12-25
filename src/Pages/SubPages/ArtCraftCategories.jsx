const ArtCraftCategories = () => {
  const categories = [
    {
      id: 1,
      name: "Clay Sculpture",
      image: "https://i.ibb.co.com/JjVZrwk7/ranaji-deb-XQOs85-UA6ss-unsplash.jpg"
    },
    {
      id: 2,
      name: "Stone Sculpture",
      image: "https://i.ibb.co.com/ksnHGQFF/alex-muzenhardt-Rs-Q6-Z8-Qzl8s-unsplash.jpg"
    },
    {
      id: 3,
      name: "Metal Sculpture",
      image: "https://i.ibb.co.com/LX1MMzqq/sam-burke-ZCMKe-Gw-J4w-unsplash.jpg"
    },
    {
      id: 4,
      name: "Food Carving",
      image: "https://i.ibb.co.com/CK0KMVHw/hailey-tong-NMBO2-Ee-DMQk-unsplash.jpg"
    },
    {
      id: 5,
      name: "Natural Material Sculpture",
      image: "https://i.ibb.co.com/prKyMrNX/zosia-szopka-0-WOHRCt-ZOk-E-unsplash.jpg"
    },
    {
      id: 6,
      name: "Beaded Sculpture",
      image: "https://i.ibb.co.com/TBgTLcyG/amin-zabardast-63-Efi-Jck-40-unsplash.jpg"
    }
  ];

  return (
    <div className="my-12 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">
        Sculpture & Modeling Categories
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map(category => (
          <div
            key={category.id}
            className="border rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={category.image}
              alt={category.name}
              className="h-48 w-full object-cover rounded-t-xl"
            />

            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold mb-2">
                {category.name}
              </h3>

              <button className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700">
                View Items
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArtCraftCategories;

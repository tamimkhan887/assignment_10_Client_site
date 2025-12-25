import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
const MyItem = ({ myItem ,  setMyItems , myItems}) => {

    const {
        _id,
        itemName,
        subName,
        image,
        price,
        rating,
        customization,
        stockStatus,
    } = myItem;




    const handleDelete = (id) => {
        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                confirmButton: "btn btn-success",
                cancelButton: "btn btn-danger"
            },
            buttonsStyling: false
        });
        swalWithBootstrapButtons.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "No, cancel!",
            reverseButtons: true
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://assignment-10-server-site-n8e7w1rgx-md-tamim-khans-projects.vercel.app/cartItems/id/${id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            const remainningItem = myItems.filter(myItem=>myItem._id !== id);
                            setMyItems(remainningItem);
                            swalWithBootstrapButtons.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                        }
                    })
            } else if (
                /* Read more about handling dismissals below */
                result.dismiss === Swal.DismissReason.cancel
            ) {
                swalWithBootstrapButtons.fire({
                    title: "Cancelled",
                    text: "Your file is safe :)",
                    icon: "error"
                });
            }
        });

    }
    const naviagte = useNavigate();

    const handleUpdate = (id) =>{
        naviagte(`/update/${id}`)
    }

    return (
        <div className="border rounded-lg shadow p-4 m-2">
            <img src={image} alt={itemName} className="h-96 w-full rounded-md" />
            <h2 className="text-xl font-semibold mt-2">{itemName}</h2>
            <p className="text-gray-600">{subName}</p>
            <p className="mt-1"><strong>Price:</strong> ${price}</p>
            <p><strong>Rating:</strong> {rating} / 5</p>
            <p><strong>Customization:</strong> {customization ? "Yes" : "No"}</p>
            <p><strong>Stock Status:</strong> {stockStatus}</p>
            <div className="flex justify-between mt-4">
                <button onClick={()=>handleUpdate(_id)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                >
                    Update
                </button>
                <button
                    onClick={() => handleDelete(_id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default MyItem;

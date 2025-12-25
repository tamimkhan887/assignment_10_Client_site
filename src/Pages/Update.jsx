import React from 'react';
import { useLoaderData } from 'react-router-dom';
import Swal from 'sweetalert2';
const Update = () => {
    const data = useLoaderData();
    const {
        _id,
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
        userName,
    } = data;
    const handleUpdate = (e) => {
        e.preventDefault();
        const form = e.target;
        const itemName = form.itemName.value;
        const subName = form.subName.value;
        const image = form.image.value;
        const description = form.description.value;
        const price = form.price.value;
        const rating = form.rating.value;
        const processingTime = form.processingTime.value;
        const customization = form.customization.value;
        const stockStatus = form.stockStatus.value;
        const email = form.email.value;
        const userName = form.userName.value;
        const updatedcart = {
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
            userName,
        }
        fetch(`https://assignment-10-server-site-n8e7w1rgx-md-tamim-khans-projects.vercel.app/cartItems/id/${_id}`, {
            method: "PUT",
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedcart)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        title: "Item Updated Successfully",
                        icon: "success",
                        draggable: true
                    });
                }
            })
    }
    return (
        <div>
            <div className="my-10 flex justify-center items-center">
                <div className="w-full mx-10  p-4 border rounded-xl shadow">
                    <h2 className="text-xl font-bold mb-3 text-center">Update Existing Craft Item</h2>

                    <form onSubmit={handleUpdate}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <fieldset className="fieldset">
                                <p className="label ml-3">Enter Item Name</p>
                                <input type="text" placeholder="Name" name="itemName" defaultValue={itemName} className="input input-info -mt-1 h-10 text-xs w-full" required />
                            </fieldset>
                            <fieldset className="fieldset">
                                <p className="label ml-3">Enter Item SubCategory Name</p>
                                <input type="text" placeholder="SubCategory Name" name="subName" defaultValue={subName} className="input input-info -mt-1 h-10 text-xs w-full" required />
                            </fieldset>
                            <fieldset className="fieldset">
                                <p className="label ml-3">Enter Item Image</p>
                                <input type="text" placeholder="Image" name="image" defaultValue={image} className="input input-info -mt-1 h-10 text-xs w-full" required />
                            </fieldset>
                            <fieldset className="fieldset">
                                <p className="label ml-3">Enter Item Short Description</p>
                                <input type="text" placeholder="Short Description" name="description" defaultValue={description} className="input input-info -mt-1 h-10 text-xs w-full" required />
                            </fieldset>

                            <fieldset className="fieldset">
                                <p className="label ml-3">Enter Item Price</p>
                                <input type="text" name="price" defaultValue={price} placeholder="Price" className="input input-info -mt-1 h-10 text-xs w-full" required />
                            </fieldset>
                            <fieldset className="fieldset">
                                <p className="label ml-3">Enter Item Rating</p>
                                <input type="text" name="rating" defaultValue={rating} placeholder="Rating" className="input input-info -mt-1 h-10 text-xs w-full" required />
                            </fieldset>
                            <fieldset className="fieldset">
                                <p className="label ml-3">Customization</p>
                                <input type="text" name="customization" defaultValue={customization} placeholder="example- yes, no" className="input input-info -mt-1 h-10 text-xs w-full" required />
                            </fieldset>
                            <fieldset className="fieldset">
                                <p className="label ml-3">Processing Time</p>
                                <input type="text" name="processingTime" defaultValue={processingTime} placeholder="Process Time" className="input input-info -mt-1 h-10 text-xs w-full" required />
                            </fieldset>
                            <fieldset className="fieldset">
                                <p className="label ml-3">Stock Status</p>
                                <input type="text" name="stockStatus" defaultValue={stockStatus} placeholder="example- In stock, Made to Order" className="input input-info -mt-1 h-10 text-xs w-full" required />
                            </fieldset>
                            <fieldset className="fieldset">
                                <p className="label ml-3">Enter User Email</p>
                                <input type="email" name="email" defaultValue={email} placeholder="User Email" className="input input-info -mt-1 h-10 text-xs w-full" required />
                            </fieldset>
                            <fieldset className="fieldset md:col-span-2">
                                <p className="label ml-3">Enter User Name</p>
                                <input type="text" name="userName" defaultValue={userName} placeholder="User Name " className="input input-info -mt-1 h-10 text-xs w-full" required />
                            </fieldset>
                            <input type="submit" value="Update" className="btn w-full btn-info btn-soft mt-3 md:col-span-2" />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Update;
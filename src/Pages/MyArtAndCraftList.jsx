import { useLoaderData } from "react-router-dom";
import CantfindAnyItem from "./SubPages/CantfindAnyItem";
import MyItem from "./SubPages/myItem";
import { useState } from "react";

const MyArtAndCraftList = () => {
    const actualmyItems = useLoaderData();
    const [myItems , setMyItems] = useState(actualmyItems);

    if(myItems.length === 0){
        return <CantfindAnyItem></CantfindAnyItem>;
    }
    return (
        <div className="grid md:grid-cols-2 gap-2 mt-4">
            {
                myItems.map(myItem=> <MyItem myItem={myItem } setMyItems={setMyItems} key={myItem._id} myItems={myItems}></MyItem>)
            }
        </div>
    );
};

export default MyArtAndCraftList;
import {createBrowserRouter} from "react-router-dom";
import Root from "../Layout/Root";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AddCraftItem from "../Pages/AddCraftItem";
import PrivateRoute from "./PrivateRoute";
import AllArtAndCraft from "../Pages/AllArtAndCraft";
import ViewDetails from "../Pages/ViewDetails";
import MyArtAndCraftList from "../Pages/MyArtAndCraftList";
import Update from "../Pages/Update";
import ErrorPage from "../Pages/ErrorPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Root></Root>,
        errorElement: <ErrorPage></ErrorPage>,
        children:[
            {
                path:"/",
                element:<Home></Home>,
            },{
                path:"/addCraftItem",
                element: <PrivateRoute><AddCraftItem></AddCraftItem></PrivateRoute>
            },{
                path:"/allartcraftitem",
                element: <AllArtAndCraft></AllArtAndCraft>
            },
            {
                path:"/login",
                element: <Login></Login>
            },{
                path:"/viewDetails/id/:id",
                element: <PrivateRoute><ViewDetails></ViewDetails></PrivateRoute>,
                loader: ({params})=>fetch(`https://assignment-10-server-site-n8e7w1rgx-md-tamim-khans-projects.vercel.app/cartItems/id/${params.id}`)
            },
            {
                path:"/register",
                element:<Register></Register>
            },{
                path:"/myartcraftitem/email/:email",
                element: <PrivateRoute><MyArtAndCraftList></MyArtAndCraftList></PrivateRoute>,
                loader: ({params})=>fetch(`https://assignment-10-server-site-n8e7w1rgx-md-tamim-khans-projects.vercel.app/cartItems/email/${params.email}`)
            },{
                path:"/update/:id",
                element:<PrivateRoute><Update></Update></PrivateRoute>,
                loader:({params})=>fetch(`https://assignment-10-server-site-n8e7w1rgx-md-tamim-khans-projects.vercel.app/cartItems/id/${params.id}`),
            }
        ]
    }
])
export default router ;
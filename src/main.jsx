import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import router from './Routes/Route';
import './index.css'
import {
  RouterProvider,
} from "react-router-dom";
import Authprovider from './Providers/Authprovider';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Authprovider>
       <RouterProvider router={router} />
    </Authprovider>
  </StrictMode>,
)

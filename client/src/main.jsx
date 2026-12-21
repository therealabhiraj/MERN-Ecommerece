import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from "react-redux"
import {store } from "./app/store.js"
import {createBrowserRouter, RouterProvider } from "react-router-dom"
import AppLayout from "./layout/AppLayout.jsx"
import SignUpForm from './pages/user/SignUpForm.jsx'
import LoginForm from './pages/user/LoginForm.jsx'
import ProfilePage from './pages/user/ProfilePage.jsx'
import Home from './pages/home/Home.jsx'
import ProductPage from './pages/products/ProductPage.jsx'
import CartPage from './pages/cart/CartPage.jsx'
import AddressPage from './pages/address/AddressPage.jsx'
import CheckOutPage from './pages/order/CheckOutPage.jsx'
import OrderConfirmationPage from './pages/order/OrderConfirmationPage.jsx'


let router = createBrowserRouter([
{
  path:"/",
  element:<AppLayout/>,
  children:[
    {
      path:"/",
      element:<Home/>
    },
    {
      path:"/signup",
      element:<SignUpForm/>
    },
    {
      path:"/login",
      element:<LoginForm/>
    },
    {
      path:"/userprofile",
      element:<ProfilePage/>
    },
    {
      path:"/product/:productId",
      element:<ProductPage/>
    },
    {
      path:"/cart",
      element:<CartPage/>
    },
    {
      path:"/address",
      element:<AddressPage/>
    },
    {
      path:"/checkout",
      element:<CheckOutPage/>
    },
    {
      path:"/order-success/:orderId",
      element:<OrderConfirmationPage/>
    }
  ]
}
  
])


createRoot(document.getElementById('root')).render(
  <Provider store ={store}>
    <StrictMode>
      <RouterProvider router={router}/>
    </StrictMode>
  </Provider>
)

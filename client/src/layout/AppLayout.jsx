import React, { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'
import {fetchUserProfile} from "../features/user/userSlice"
import {useDispatch} from "react-redux"

function AppLayout() {

    const dispatch = useDispatch()

    useEffect(()=>{
        dispatch(fetchUserProfile())
    },[dispatch])

return (
    <>
        <div className='min-h-screen flex flex-col'>
            <Header/>
            <main className='flex-grow w-full pb-10'>
                <Outlet/>
            </main>
            <Footer/>
        </div>
    </>
)
}

export default AppLayout

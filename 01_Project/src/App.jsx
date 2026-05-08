import React from 'react'
import Navbar from './Components/Navbar'
import Homepage from './Pages/Homepage'
import './App.css'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './Components/Footer'
import AllRooms from './Pages/AllRooms'
import RoomDetails from './Pages/RoomDetails'
import Mybooking from './Pages/Mybooking'
import HotelReg from './Components/HotelReg'
import LayOut from './Pages/HotelOwner/LayOut'
import Dashboard from './Pages/HotelOwner/Dashboard'
import AddRoom from './Pages/HotelOwner/AddRoom'
import ListRoom from './Pages/HotelOwner/ListRoom'
import Testimonial from './Components/Testimonial'
import AboutPage from './Pages/AboutPage'
import {Toaster} from 'react-hot-toast'
import { useAppContext } from './context/AppState'
const App = () => {
  const location = useLocation();
  const isOwnerpath = location.pathname.includes("owner");
  const {showHotelReg} = useAppContext();

  return (
    <div>
      {/* Navbar */}
      <Toaster />

      {/* Show HotelReg only on owner routes */}
      {!isOwnerpath && <Navbar />}
      {showHotelReg && <HotelReg />}

      {/* Main Content */}
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/rooms' element={<AllRooms />} />
          <Route path='/rooms/:id' element={<RoomDetails key={location.pathname} />} />
          <Route path='/my-bookings' element={<Mybooking />} />
          <Route path='/experience' element={<Testimonial />} />
          <Route path='/about' element={<AboutPage />} />

          {/* Owner Nested Routes */}
          <Route path='/owner' element={<LayOut />}>
            <Route index element={<Dashboard />} />
            <Route path='add-room' element={<AddRoom />} />
            <Route path='list-room' element={<ListRoom />} />
          </Route>
        </Routes>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
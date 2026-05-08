import React, { useState } from 'react'
import reglmage from '../assets/regimage.png'
import { IoIosCloseCircleOutline } from "react-icons/io";
import { useAppContext } from '../context/AppState';
import { cities } from '../data/cities';
import { toast } from 'react-hot-toast';

const HotelReg = () => {
  const {setShowHotelReg,axios, getToken, setIsOwner} = useAppContext();

  const [name,setName] = useState("")
  const [address, setAddress] = useState("")
  const [contact, setContact] = useState("")
  const [city, setCity] = useState("")
  const [loading, setLoading] = useState(false)

  const onSubmitHandler = async (event)=> {
         try {
             event.preventDefault();
             
             // Validation
             if (!name.trim() || !address.trim() || !contact.trim() || !city) {
               toast.error("Please fill all fields");
               return;
             }
             
             // Validate contact is numeric
             if (!/^[0-9]{10}$/.test(contact.replace(/[\s-]/g, ''))) {
               toast.error("Please enter a valid 10-digit phone number");
               return;
             }
             
             setLoading(true);
             const token = await getToken();
             console.log("TOKEN",token)
             if (!token) {
               toast.error("Please sign in to register a hotel");
               setLoading(false);
               return;
             }
             const{data} = await axios.post(`/api/hotels`, {name,contact,address,city}, {headers:{Authorization:`Bearer ${token}`}})
             if(data.success){
              toast.success(data.message);
              setIsOwner(true)
              // Reset form
              setName("");
              setAddress("");
              setContact("");
              setCity("");
              setShowHotelReg(false);

             }else{
              toast.error(data.message)
             }
         } catch (error) {
          console.log(error);
          if (error.response?.status === 401) {
              toast.error("Unauthorized: Please sign in again");
          } else if (error.response?.data?.message) {
              toast.error(error.response.data.message);
          } else {
              toast.error(error.message || "An error occurred");
          }
         } finally {
          setLoading(false);
         }
  }

  return (
    <div onClick={()=> setShowHotelReg(false)} className='fixed top-0 bottom-0 left-0 right-0 z-100 flex items-center justify-center bg-black/70'>
        <form onSubmit={onSubmitHandler} onClick={(e)=> e.stopPropagation()} className='flex bg-white rounded-xl max-w-4xl max-md:mx-2'>
            <img src={reglmage} alt="" className='w-1/2 rounded-xl hidden md:block'/>
            
            <div className='relative flex flex-col items-center md:w-1/2 p-8 md:p-10'>
               
               {/* ✅ Close Button */}
               <IoIosCloseCircleOutline  
                 onClick={() => {
                  //  setOpen(false);
                   setShowHotelReg(false);
                 }}
                 className='absolute top-4 right-4 h-6 w-6 cursor-pointer text-gray-600 hover:text-red-500'
               />

               <p className='text-2xl font-semibold mt-6'>Register your Hotel</p>

               {/* Hotel Name */}
               <div className='w-full mt-4'>
                     <label className='font-medium text-gray-500'>Hotel Name</label>
                     <input type="text" onChange={(e)=> setName(e.target.value)} value={name} placeholder='Type here' className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required/>
               </div>

               {/* Phone */}
               <div className='w-full mt-4'>
                     <label className='font-medium text-gray-500'>Contact (10-digit)</label>
                     <input type="tel" onChange={(e)=> setContact(e.target.value.replace(/[^0-9]/g, ''))} value={contact} placeholder='10-digit number' maxLength='10' className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required/>
               </div>

               {/* Address */}
               <div className='w-full mt-4'>
                     <label className='font-medium text-gray-500'>Address</label>
                     <input type="text" onChange={(e)=> setAddress(e.target.value)} value={address} placeholder='Type here' className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required/>
               </div>

               {/* City */}
               <div className='w-full mt-4 max-w-60 mr-auto'>
                <label className='font-medium text-gray-500'>City</label>
                <select onChange={(e)=> setCity(e.target.value)} value={city} className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required>
                    <option value="">Select City</option>
                    {cities.map((city, index)=>(
                        <option key={index} value={city}>{city}</option>
                    ))}
                </select>
               </div>

               <button type='submit' disabled={loading} className='bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all text-white mr-auto px-6 py-2 rounded cursor-pointer mt-6'>
                  {loading ? 'Registering...' : 'Register'}
               </button>

            </div>
        </form>
    </div>
  )
}

export default HotelReg;
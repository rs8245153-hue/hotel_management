import axios from "axios";
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useUser, useAuth } from "@clerk/clerk-react";
import { toast } from "react-hot-toast";
import { AppContext } from "./AppState";

axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

export const AppProvider = ({ children }) => {

   const currency =
      import.meta.env.VITE_CURRENCY || "$";

   const navigate = useNavigate();

   const { user, isLoaded } = useUser();

   const { getToken } = useAuth();

   const [isOwner, setIsOwner] = useState(false);

   const [showHotelReg, setShowHotelReg] =
      useState(false);

   const [searchedCities, setSearchedCities] =
      useState([]);

   // FETCH USER DATA
   const fetchUser = useCallback(async () => {

      try {

         const token = await getToken();

         console.log("TOKEN =>", token);

         if (!token) return;

         const { data } = await axios.get(
            "/api/user",
            {
               headers: {
                  Authorization: `Bearer ${token}`
               }
            }
         );

         if (data.success) {

            setIsOwner(
               data.role === "hotelOwner"
            );

            setSearchedCities(
               data.recentSearchedCities
            );

         }

      } catch (error) {

         console.log(error);

         if (error.response?.status === 401) {

            toast.error(
               "Unauthorized: Please sign in again"
            );

         } else {

            toast.error(
               error.response?.data?.message ||
               error.message
            );

         }

      }

   }, [getToken]);


   // INIT USER
   useEffect(() => {

      const initUser = async () => {

         try {

            // Wait until Clerk fully loads
            if (!isLoaded || !user) return;

            const token = await getToken();

            console.log("INIT TOKEN =>", token);

            if (!token) return;

            // CREATE USER IN DB
            await axios.post(
               "/api/user/store",
               {},
               {
                  headers: {
                     Authorization: `Bearer ${token}`
                  }
               }
            );

            // FETCH USER
            await fetchUser();

         } catch (error) {

            console.log(
               "INIT USER ERROR =>",
               error
            );

         }

      };

      initUser();

   }, [user, isLoaded]);


   const value = {
      currency,
      navigate,
      user,
      getToken,
      axios,
      isOwner,
      setIsOwner,
      showHotelReg,
      setShowHotelReg,
      searchedCities,
      setSearchedCities
   };

   return (
      <AppContext.Provider value={value}>
         {children}
      </AppContext.Provider>
   );

};
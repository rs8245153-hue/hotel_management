import React, { useState, useEffect, useMemo } from "react";
import Title from "../../Components/Title";
import { MdAddToDrive, MdDelete } from "react-icons/md";
import { useAppContext } from "../../context/AppState";
import { toast } from "react-hot-toast";

const AddRoom = () => {
  const { axios, getToken } = useAppContext();
  const [loading, setLoading] = useState(false);
  
  // Generate and cleanup blob URLs
  const blobUrls = useMemo(() => {
    return Object.entries(images).reduce((acc, [key, file]) => {
      if (file) acc[key] = URL.createObjectURL(file);
      return acc;
    }, {});
  }, [images]);

  useEffect(() => {
    return () => {
      Object.values(blobUrls).forEach(url => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, [blobUrls]);

  const [images, setImages] = useState({
    1: null,
    2: null,
    3: null,
    4: null,
  });

  const [inputs, setInputs] = useState({
    roomType: "",
    pricePerNight: "",
    amenities: {
      "Free Wifi": false,
      "Free Breakfast": false,
      "Room Service": false,
      "Mountain View": false,
      "Pool Access": false,
    },
  });

  // Handle text/select input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  // Handle amenities
  const handleAmenityChange = (amenity) => {
    setInputs((prev) => ({
      ...prev,
      amenities: {
        ...prev.amenities,
        [amenity]: !prev.amenities[amenity],
      },
    }));
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Validation
      if (!inputs.roomType) {
        toast.error("Please select a room type");
        return;
      }
      if (!inputs.pricePerNight || inputs.pricePerNight <= 0) {
        toast.error("Please enter a valid price");
        return;
      }
      if (!Object.values(images).some(img => img)) {
        toast.error("Please upload at least one image");
        return;
      }

      setLoading(true);
      const token = await getToken();
      
      if (!token) {
        toast.error("Please sign in to add a room");
        setLoading(false);
        return;
      }

      // Create FormData for multipart/form-data
      const formData = new FormData();
      formData.append("roomType", inputs.roomType);
      formData.append("pricePerNight", inputs.pricePerNight);
      formData.append("amenities", JSON.stringify(inputs.amenities));
      
      // Append images
      Object.entries(images).forEach(([key, file]) => {
        if (file) formData.append(`image${key}`, file);
      });

      const { data } = await axios.post("/api/rooms", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      if (data.success) {
        toast.success("Room added successfully!");
        // Reset form
        setInputs({
          roomType: "",
          pricePerNight: "",
          amenities: {
            "Free Wifi": false,
            "Free Breakfast": false,
            "Room Service": false,
            "Mountain View": false,
            "Pool Access": false,
          },
        });
        setImages({ 1: null, 2: null, 3: null, 4: null });
      } else {
        toast.error(data.message || "Failed to add room");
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
  };

  return (
    <div className="p-6">
      <form onSubmit={handleSubmit} className="max-w-4xl">
        <Title
          align="left"
          font="outfit"
          title="Add Room"
          subtitle="Please enter all the room details carefully, including the room type, price per night, and available amenities. Make sure the information is correct and clear so customers can easily understand the room features and make better booking decisions without any confusion."
        />

        {/* Image Upload */}
        <p className="text-gray-800 mt-10 font-medium">Images</p>

        <div className="grid grid-cols-2 sm:flex gap-4 my-4 flex-wrap">
          {Object.keys(images).map((key) => (
            <label
              key={key}
              htmlFor={`roomImage${key}`}
              className="cursor-pointer relative"
            >
              <div
                className={`w-28 h-28 p-1 border-2 border-dashed rounded-xl
                flex items-center justify-center overflow-hidden
                transition-all duration-300
                ${
                  images[key]
                    ? "border-green-500 shadow-md"
                    : "border-gray-300 hover:border-blue-500"
                }`}
              >
                {images[key] ? (
                  <>
                    <img
                      src={blobUrls[key]}
                      alt="preview"
                      className="w-full h-full object-cover rounded-lg"
                    />

                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setImages((prev) => ({ ...prev, [key]: null }));
                      }}
                      className="absolute top-1 right-1 bg-white rounded-full p-1 shadow"
                    >
                      <MdDelete className="text-red-500 text-sm" />
                    </button>
                  </>
                ) : (
                  <MdAddToDrive className="text-3xl text-gray-400" />
                )}
              </div>

              <input
                type="file"
                hidden
                accept="image/*"
                id={`roomImage${key}`}
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setImages((prev) => ({ ...prev, [key]: file }));
                  }
                }}
              />
            </label>
          ))}
        </div>

        {/* Room Type & Price */}
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          
          {/* Room Type Select */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Select Room Type
            </label>
            <select
              name="roomType"
              value={inputs.roomType}
              onChange={handleChange}
              className="w-full max-w-sm border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              required
            >
              <option value="">-- Choose Room Type --</option>
              <option value="Single Bed">Single Bed</option>
              <option value="Double Bed">Double Bed</option>
              <option value="Luxury Room">Luxury Room</option>
              <option value="Suite Room">Suite Room</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Price Per Night
            </label>
            <input
              type="number"
              name="pricePerNight"
              value={inputs.pricePerNight}
              onChange={handleChange}
              className="w-full max-w-sm border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter price"
              required
            />
          </div>
        </div>

        {/* Amenities */}
        <div className="mt-8">
          <p className="font-medium mb-3">Amenities</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {Object.keys(inputs.amenities).map((amenity) => (
              <label key={amenity} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={inputs.amenities[amenity]}
                  onChange={() => handleAmenityChange(amenity)}
                />
                {amenity}
              </label>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="mt-8 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
        >
          {loading ? "Adding Room..." : "Add Room"}
        </button>
      </form>
    </div>
  );
};

export default AddRoom;

import Imageone from "../assets/Image1.png";
import Imagetwo from "../assets/Image2.png";
import Imagethree from "../assets/Image3.png";
import Imagefour from "../assets/Image4.png";
import Logo from "../assets/Logo.png";
import {
  FaBed,
  FaWifi,
  FaUtensils,
  FaSwimmingPool,
} from "react-icons/fa";

export const roomImages = [Imageone, Imagetwo, Imagethree, Imagefour];

export const exclusiveOffers = [
  {
    id: 1,
    image: roomImages[0],
    roomType: "Luxury",
    pricePerNight: 4200,
    rating: 4.5,
    checkInDate: "2026/08/12",
    checkOutDate: "2026/08/15",
    isPaid: true,
    amenities: [
      { icon: FaBed, label: "King Bed" },
      { icon: FaWifi, label: "Free WiFi" },
      { icon: FaUtensils, label: "Restaurant" },
    ],
    hotel: {
      name: "Deluxe King Room",
      address: "New York, USA",
      owner: {
        name: "John Smith",
        image: Logo,
        reviews: "200+ reviews",
      },
    },
  },
  {
    id: 2,
    image: roomImages[1],
    roomType: "Standard",
    pricePerNight: 3500,
    rating: 4.2,
    checkInDate: "2026/08/12",
    checkOutDate: "2026/08/15",
    isPaid: true,
    amenities: [
      { icon: FaBed, label: "Double Bed" },
      { icon: FaWifi, label: "Free WiFi" },
    ],
    hotel: {
      name: "Standard Queen Room",
      address: "Miami, USA",
      owner: {
        name: "Emma Williams",
        image: Logo,
        reviews: "150+ reviews",
      },
    },
  },
  {
    id: 3,
    image: roomImages[2],
    roomType: "Executive",
    pricePerNight: 5800,
    rating: 4.8,
    checkInDate: "2026/08/12",
    checkOutDate: "2026/08/15",
    isPaid: false,
    amenities: [
      { icon: FaBed, label: "Luxury Bed" },
      { icon: FaSwimmingPool, label: "Swimming Pool" },
    ],
    hotel: {
      name: "Executive Suite",
      address: "Denver, USA",
      owner: {
        name: "Michael Brown",
        image: Logo,
        reviews: "320+ reviews",
      },
    },
  },
  {
    id: 4,
    image: roomImages[3],
    roomType: "Presidential",
    pricePerNight: 7200,
    rating: 5,
    checkInDate: "2026/08/12",
    checkOutDate: "2026/08/15",
    isPaid: false,
    amenities: [
      { icon: FaBed, label: "Premium Suite Bed" },
      { icon: FaWifi, label: "Unlimited WiFi" },
      { icon: FaUtensils, label: "Fine Dining" },
    ],
    hotel: {
      name: "Royal Presidential Suite",
      address: "Los Angeles, USA",
      owner: {
        name: "Sophia Johnson",
        image: Logo,
        reviews: "500+ reviews",
      },
    },
  },
];

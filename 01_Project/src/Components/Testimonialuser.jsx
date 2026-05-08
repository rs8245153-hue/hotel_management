import React from "react";

const Testimonialuser = () => {
  const dummyTestimonialData = [
    {
      image:
        "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
      name: "Rahul Sharma",
      content:
        "The hotel booking process was smooth and hassle-free. The room was clean, spacious, and well-maintained.",
      rating: 5,
      address: "Mumbai, India",
      review: "Excellent service and very professional staff."
    },
    {
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
      name: "Emily Johnson",
      content:
        "I loved the ambiance and hospitality. The check-in and check-out process was quick and well managed.",
      rating: 4,
      address: "London, UK",
      review: "Comfortable stay with great customer support."
    },
    {
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop",
      name: "David Kim",
      content:
        "The online reservation system made it easy to book my stay. The hotel facilities exceeded my expectations.",
      rating: 4,
      address: "Seoul, South Korea",
      review: "Very good experience overall."
    }
  ];

  const sortedTestimonials = [...dummyTestimonialData].sort(
    (a, b) => b.rating - a.rating
  );

  return (
    <div className="px-6 xl:px-20 py-24 bg-gray-50">
      <div className="text-center mb-14">
        <h2 className="text-slate-700 text-4xl font-semibold">
          What Our Guests Say
        </h2>
        <p className="text-gray-500">
          Real experiences from guests who stayed at our hotel.
        </p>
      </div>

      {/* ONE LINE LAYOUT */}
      <div className="flex justify-center gap-6 flex-wrap">
        {sortedTestimonials.map((testimonial, index) => (
          <div
            key={index}
            className="w-[320px] p-6 rounded-xl bg-white shadow-md border border-gray-100 hover:-translate-y-2 transition duration-300"
          >
            {/* Content */}
            <p className="text-gray-600 text-sm mb-5 leading-relaxed">
              "{testimonial.content}"
            </p>

            {/* Stars + Rating + Review in One Line */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, starIndex) => (
                  <svg
                    key={starIndex}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill={
                      starIndex < testimonial.rating
                        ? "#5044E5"
                        : "#E5E7EB"
                    }
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.824 1.516 8.284L12 18.897l-7.452 4.517 1.516-8.284L0 9.306l8.332-1.151z" />
                  </svg>
                ))}
              </div>

              <span className="font-medium">
                {testimonial.rating}.0/5
              </span>

              <span className="text-gray-400">•</span>

              <span className="italic text-gray-500 truncate">
                {testimonial.review}
              </span>
            </div>

            <hr className="mb-4 border-gray-200" />

            {/* Guest Info */}
            <div className="flex items-center gap-3">
              <img
                src={testimonial.image}
                className="w-10 h-10 object-cover rounded-full"
                alt={testimonial.name}
              />
              <div className="text-sm">
                <h3 className="font-semibold">{testimonial.name}</h3>
                <p className="text-xs text-gray-500">
                  {testimonial.address}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonialuser;

import { useQuery  } from "@tanstack/react-query";
import { useState } from "react";
import Loader from "../../Components/Loader";

const ViborgHaveReviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const fetchReviews = async () => {
    const response = await fetch("http://localhost:5023/reviews");
    if (!response.ok) throw new Error("Failed to fetch posts");
    return response.json();
  };

  const { data: data, isLoading, error } = useQuery({
    queryKey: ['reviews'],
    queryFn: fetchReviews,
    staleTime: 5000, // Data is fresh for 5 seconds
   // cacheTime: 60000, // fjernes efter et minut
    refetchOnWindowFocus: false, // Disable refetching 
});

const handleDotClick = (index) => {
    setActiveIndex(index);
  };
  

  return (
    <section className="p-28">
      <h1 className="text-4xl font-bold text-center text-green-800 mb-8">
        Reviews
      </h1>

      {isLoading && <Loader />}
      {error && <p>Error try again!!!!!</p>}
      {data && (
        <div>
          {/* Slides */}
          {data && (
                <div className="relative h-64 bg-green-500 sm:h-80 xl:h-96 flex items-center justify-center border p-6 rounded">
                    {data.map((review, index) => (
                        <div  
                            key={review._id}
                            className={`absolute transition-opacity duration-500 ${index === activeIndex ? "opacity-100" : "opacity-0"
                                } flex flex-col justify-center items-center text-center px-4`} > 
                    
                            <p className="text-4xl text-white font-bold sm:text-2xl mb-4">{review.content}</p>
                            <p className="text-white font-bold">Name: {review.author}</p>
                        </div>
                    ))}
                </div>
            )}

          {/* Dots */}
          <div className="flex justify-center mt-6 space-x-3">
            {data.map((_, index) => (
              <button
                key={index}
                className={`w-4 h-4 rounded-full ${
                  index === activeIndex ? "bg-green-600" : "bg-gray-300"
                }`}
                onClick={() => handleDotClick(index)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default ViborgHaveReviews;

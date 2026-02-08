import { useRef } from "react";
import { useMutation } from "@tanstack/react-query";

const SletReview = () => {
  const reviewIdRef = useRef();

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`http://localhost:5023/reviews/admin/` + id, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete");
    },
    onSuccess: ( ) => {
       alert("Review deleted successfully!")
       reviewIdRef.current.value = "";
    },
  });



  const handleSubmit = (e) => {
    e.preventDefault();

    const reviewId = reviewIdRef.current.value;
    
    if (!reviewId) {
      alert("Please type an ID");
      return;
    }

  {  if (window.confirm("Are you sure you want to delete this Review?"))
    deleteMutation.mutate(reviewId);
  }
  };



  return (
    <section className="container text-black">
      <h1 className="text-4xl">Slet Review</h1>


      {deleteMutation.isError && <p>Error: {deleteMutation.error.message}</p>}

      {deleteMutation.isSuccess && <p>Review deleted</p>}
      

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <label className="flex flex-col gap-2 mt-6">
          ID:
          <input
            type="text"
            ref={reviewIdRef}
            required
            className="border border-gray-400 rounded p-2 bg-transparent"
          />
        </label>

        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 transition text-white py-2 px-4 rounded w-fit"
        >
          Slet review
        </button>
      </form>

      

    </section>
  );
};

export default SletReview;
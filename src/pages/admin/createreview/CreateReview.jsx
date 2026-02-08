import { useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Loader from "../../../Components/Loader";



const CreateReview = () => {
  
  const formRef = useRef();
  const queryClient = useQueryClient();

  
  const mutation = useMutation({
    mutationFn: async (formData) => {
      const response = await fetch("http://localhost:5023/reviews/admin/", {
        method: "POST",
        body: formData
      });
      if (!response.ok) throw new Error("Failed to submit review");
      return response.json();
    },

    
    onSuccess: () => {
     
      formRef.current.reset();

      // refresh reviews list if you have a get reviews query
      queryClient.invalidateQueries(["reviews"]);
    },
  });

  // 3: Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    mutation.mutate(formData);
  }; 


  if (mutation.isLoading) return <Loader />;
  if (mutation.error) return <p>Error: {mutation.error.message}</p>;



  return (
    <section className='container text-black'>

      <title>Admin </title>
      <h1 className='text-4xl'>opret nyt Review </h1>

      <form onSubmit={handleSubmit} ref={formRef} className="flex flex-col gap-6">

        <label className="flex flex-col gap-2 mt-6">
          Navn *:
          <input
            type="text"
            name="author"
            required
            maxLength={50}
            placeholder="Skriv dit navn her..."
            className="border border-gray-400 rounded p-2 bg-transparent"/>
          
        </label>

        <label className="flex flex-col gap-2">

          Review *:
          <textarea
            name="content"
            required
            maxLength={500}
            placeholder="Skriv dit review her..."
            className="border border-gray-400 rounded p-2 bg-transparent resize-none"
            rows={4}/>
            
        </label>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 transition text-white py-2 px-4 rounded w-fit">
          Tilføj review
        </button>

      </form>


    </section>
  )
}

export default CreateReview
import { useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import Loader from "../../../Components/Loader";

const CreateGame = () => {
  const formRef = useRef();

  // Mutation for creating a new game
  const mutation = useMutation({
    mutationFn: async (formData) => {
      const response = await fetch("http://localhost:5099/games", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to create game");
      }

      return response.json();
    },
    onSuccess: (data) => {
      // Reset the form after a successful submission
      formRef.current.reset();
      alert(data.message || "Game created successfully!");
    },
    onError: (error) => {
      alert(error.message || "An error occurred while creating the game.");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target); // Collect form data
    mutation.mutate(formData); // Trigger the mutation
  };

  return (
    <section className="container text-black">
      <title>Admin - Game</title>
      <h1 className="text-4xl">Opret nyt spil</h1>

      {mutation.isLoading && <Loader />}
      {mutation.isError && (
        <p className="text-red-600">Error: {mutation.error.message}</p>
      )}
      {mutation.isSuccess && (
        <h2 className="text-2xl text-green-700 bg-white/20 p-10 mt-10 rounded">
          Game created successfully!
        </h2>
      )}

      <form onSubmit={handleSubmit} ref={formRef} className="flex flex-col gap-6">
        

        <label className="flex flex-col gap-2">
          Game:
          <input
            type="text"
            name="game"
            placeholder="Udfyld navn..."
            className="border border-gray-400 rounded p-2 bg-transparent"
          />
        </label>

        <label className="flex flex-col gap-2">
          Description:
          <input
            type="text"
            name="description"
            placeholder="Udfyld beskrivelse her..."
            className="border border-gray-400 rounded p-2 bg-transparent"
          />
        </label>

        <label className="flex flex-col gap-2">
          Vælg et billede:
          <input
            type="file"
            name="gameImage"
            className="border border-gray-400 rounded p-2 bg-transparent text-black"
          />
        </label>

        <label className="gap-2">
          Vælg et start-rating:
          <input
            type="number"
            min="1"
            max="5"
            step="1"
            name="rating"
            className="border border-gray-400 rounded p-2 bg-transparent text-black"
          />
        </label>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 transition text-white py-2 px-4 rounded w-fit"
        >
          Opret spil
        </button>
      </form>
    </section>
  );
};

export default CreateGame;
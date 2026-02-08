import { useQuery } from "@tanstack/react-query"
import Loader from "../../Components/Loader"
import { useState } from "react"

const MyApi = () => {
  const [searchKey, setsearch] = useState("")

  const fetchMusic = async () => {


    // Function to fetch posts
    const response = await fetch("http://localhost:5099/games");
    if (!response.ok) throw new Error('Failed to fetch posts');
    return response.json();
  };


  // useQuery to fetch and manage data
  const { data: data, isLoading, error } = useQuery({
    queryKey: ['game'],
    queryFn: fetchMusic,
    staleTime: 5000, // Data is fresh for 5 seconds
    cacheTime: 60000, // Data is cached for 1 minute
    refetchOnWindowFocus: false, // Disable refetching on window focus
  });




  const handleSearch = (e) => {
    e.preventDefault()
  }





  return (
    <section className="p-28">
      <h1 className="text-4xl font-bold text-center text-green-600 mb-10">
        Games from API
      </h1>

      {/* Loading & Error States */}
      {isLoading && <Loader />}
      {error && <Loader />}

      {/* Data Grid */}


      <div className="flex space-x-9 p-5 justify-center">


        <form onSubmit={handleSearch}>
          <label> Søg noget
            <input
              type="text"
              value={searchKey}
              onChange={(e) => setsearch(e.target.value)}
              placeholder="Søg noget"
              className="text-black text-center ml-3.5 border border-black" />


          </label>
          <button type="submit"

            className="rounded bg-blue-900 px-4 py-2 font-bold text-white ml-4">
            Søg
          </button>
        </form>


      </div>



      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">

        {data && data.games.map((g) => (


          <div
            key={g._id}
            className="rounded-2xl p-6 border border-black hover:border-green-400 transition-all hover:-translate-y-1">

            <h2 className="text-xl font-semibold text-black mb-3 hover:underline">
              {g.game}
            </h2>

            <ul className="text-black space-y-1 opacity-90">
              <li>ID: {g.game}</li>
              <li>Description:<br />{g.description}</li>
              <li>Date: {new Date(g.date).toLocaleDateString()}</li>
              <img src={"http://localhost:5099/images/" + g.gameImage} alt="" />
            </ul>
          </div>

        ))}

      </div>

    </section>
  )
}

export default MyApi

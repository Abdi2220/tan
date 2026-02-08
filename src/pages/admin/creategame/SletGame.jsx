import { useQuery, useMutation } from "@tanstack/react-query";
import Loader from "../../../Components/Loader";




const SletGame = () => {

  // Fetch games
  const { data, isLoading, isError } = useQuery({
    queryKey: ["games"],
    queryFn: async () => {
      const res = await fetch("http://localhost:5099/games");
      if (!res.ok) throw new Error("Failed to fetch games");
      return res.json();
    },
  });



  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`http://localhost:5099/games/admin/` + id, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");
    },
    onSuccess: () => {
      alert("Game deleted successfully!");
    },
  });



  // Handle delete
  const handleDelete = (gameId, gameTitle) => {
    if (window.confirm(`Are you sure you want to delete: ${gameTitle}?`)) {
      deleteMutation.mutate(gameId);
    }
  };



  // Handle loading and error states
  if (isLoading) return <Loader/>

  if (isError) return <p>Error loading games</p>;



  return (
    <section>
      <title>ADMIN - Game</title>
      <h1 className="text-4xl my-10">Slet games</h1>

      {deleteMutation.isError && <p>Error: {deleteMutation.error.message}</p>}
      {deleteMutation.isSuccess && <p>Game deleted</p>}

      <div className="overflow-x-auto p-10">
        <table className="min-w-full border border-black rounded-2xl overflow-hidden">
          <thead className="bg-blue-900">
            <tr>
              <th className="px-6 py-4 text-left font-semibold text-white uppercase border-b border-gray-600">
                Titel
              </th>
              <th className="px-6 py-4 text-left font-semibold text-white border-b border-gray-600 uppercase">
                Beskrivelse
              </th>
              <th className="px-6 py-4 text-left font-semibold text-black border-b border-gray-600">
                RET
              </th>
              <th className="px-6 py-4 text-left font-semibold text-black border-b border-gray-600">
                Slet
              </th>
            </tr>
          </thead>
          <tbody>
            {data.games.map((g) => (
              <tr
                key={g._id}
                className="border-b border-white/20 transition-all"
              >
                <td className="px-6 py-4 text-black border-r">{g.game}</td>
                <td className="px-6 py-4 text-black border-r border-white/10">
                  {g.description}
                </td>
                <td className="px-6 py-4 text-black border-r border-white/10">
                  <a
                    href="#"
                    className="text-green-400 font-medium hover:underline"
                  >
                    ✏
                  </a>
                </td>
                <td className="px-6 py-4 text-black">
                  <button
                    onClick={() => handleDelete(g._id, g.game)}
                    className="text-red-400 font-medium hover:underline"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default SletGame;
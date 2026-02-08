import { useQuery } from "@tanstack/react-query"
import Loader from "../../Components/Loader"




const EnergyData = () => {

   // const { makeRequest, isLoading, data, error } = useRequestData()

   /*  useEffect(() => {
        makeRequest("https://api.energidataservice.dk/dataset/CO2Emis?start=StartOfYear&end=now&limit=22", "GET")
    }, [])


 */
    const fetchEnergy = async () => {
        
      
      await new Promise((resolve) => setTimeout(resolve, 2000));


     // Function to fetch posts
     const response = await fetch('https://api.energidataservice.dk/dataset/CO2Emis?start=StartOfYear&end=now&limit=22');
     if (!response.ok) throw new Error('Failed to fetch data');
     return response.json();
 };

    

      // useQuery to fetch and manage data
    const { data, energy, isLoading, error } = useQuery({
      queryKey: ['energyKey'],
      queryFn: fetchEnergy,
      staleTime: 60000, 
      cacheTime: 60000, 
      refetchOnWindowFocus: false,
    });


    if (isLoading) return <Loader/>

    // Error state
    if (error) return <p>Error: {error.message}</p>;


    return (
        <section className="p-28">
            <h1 className="text-4xl font-bold text-center text-green-600 mb-10">
                Denmark Energy Data
            </h1>

            {/* Loading & Error States */}
            {isLoading && (
                <Loader />
            )}
            {error && (
                <Loader />
            )}

            



    {data && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {data.records.map((record, index) => (
                <div
                key={index}
                className="rounded-2xl p-6 border border-black hover:border-green-400 transition-all hover:-translate-y-1"
            >
                <h2 className="text-xl font-semibold text-black mb-3 hover:underline">
                    {record.PriceArea}
                </h2>

                <ul className="text-black space-y-1 opacity-90">
                    <li>Time: {record.Minutes5DK}</li>
                    <li>CO2 Emission: {record.CO2Emission}</li>

                    <li>price: {record.PriceArea}</li>
                </ul>
            </div>
            ))}
            </div>
        )}


        </section>
    )
}

export default EnergyData
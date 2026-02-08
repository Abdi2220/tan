import { useQuery } from "@tanstack/react-query";
import Loader from "../../Components/Loader";


const ViborgHaveservice1 = () => {
     //   Query: About
    const { data: data, isLoading: aboutLoading, error: aboutError } = useQuery({

        queryKey: ["about"],
        queryFn: async () => {
            const res = await fetch("http://localhost:5023/aboutus");
            return res.json();
        },
    });

    // Query 2: Services
    const { data: dataService, isLoading: servicesLoading, error: servicesError } = useQuery({
        queryKey: ["services"],
        queryFn: async () => {
            const res = await fetch("http://localhost:5023/services");
            return res.json();
        },
    });


    // Loading
    if (aboutLoading || servicesLoading) return <Loader />;

    // Errors
    if (aboutError || servicesError) return <p>Could't find  Data</p>;
   // if (servicesError) return <p>Error fetching services section</p>;


    return (
        <section className="p-28">
            <h1 className="text-4xl font-bold text-center text-green-600 mb-16">
                Velkommen til Viborg Haveservice
            </h1>



            {/* About */}
            {data && (
                <div key={data._id} className="max-w-4xl mx-auto mb-20">
                    <div className="bg-white rounded-2xl p-10 shadow-lg">
                        <h2 className="text-3xl font-bold text-green-700 mb-6">{data.title}</h2>
                        <div
                            className="text-gray-700 text-lg"
                            dangerouslySetInnerHTML={{ __html: data.content }}
                        />
                        <button className="mt-8 bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700">
                            Læs mere
                        </button>
                    </div>
                </div>
            )}


            {/* SERVICES */}
            <div className="flex flex-wrap justify-center gap-6">
                {dataService && dataService.map((service) => (
                    <div
                        key={service._id}
                        className="w-full max-w-sm p-6 border border-white hover:border-green-400 transition-all hover:-translate-y-1 bg-white shadow-lg rounded-2xl mb-10">

                        {service.image && (
                            <img
                                src={"http://localhost:5023/images/" + service.image}
                                alt={service.title}
                                className="w-full h-64 object-cover rounded-xl mb-6" />

                        )}
                        <h2 className="text-2xl font-bold text-green-700 mb-4">{service.title}</h2>
                        <p className="text-gray-700">{service.content}</p>
                    </div>
                ))}
            </div>


        </section>

    );
};

export default ViborgHaveservice1;
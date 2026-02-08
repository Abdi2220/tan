import { useEffect, useState } from "react"
import useRequestData from "../../hooks/UserRequestData"
import Loader from "../../Components/Loader";
import LeafletMap from "./LeafletMap";






const Vejr = (list) => {

    const { makeRequest, isLoading, data, error } = useRequestData()
    const { makeRequest: makeRequestDAWA, data: dataDAWA,isLoading: isLoadingDAWA,error: errorDAWA, } = useRequestData();

    const [zip, setZip] = useState(8240)
    const [formIsValid, setFormIsValid] = useState(true)


    useEffect(() => {
        if (formIsValid && zip) {
          makeRequest(
            "https://api.openweathermap.org/data/2.5/forecast",  
            "GET",
            {
              params: {
                zip: `${zip},dk`,                   
                appid: import.meta.env.VITE_APP_OPENWEATHERKEY,
                units: "metric",                     
                lang: "da"                         
              }
            }
          );
        } else {
          makeRequestDAWA(
            "https://api.dataforsyningen.dk/postnumre/autocomplete?q=" + zip
          );
        }
      }, [zip, formIsValid]);


      const get5Day = (list) => {
        if (!list) return []; // Return empty array if input is missing


        // Reduce list to one entry per day, closest to 12:00 PM
        const daysMap = list.reduce((acc, w) => {      // accumilate and weather 
          const [date, time] = w.dt_txt.split(" ");  // Split datetime into date and time
          const hour = parseInt(time.split(":")[0]); // Extract hour
    
          if (
            !acc[date] ||
            Math.abs(hour - 12) <
              Math.abs(parseInt(acc[date].dt_txt.split(" ")[1].split(":")[0]) - 12)  
          ) {
            acc[date] = w;   // Store current entry as closest to noon
          }
          return acc;
        }, {});
    
        return Object.values(daysMap).slice(0, 5);   // Get first 5 days
      };
    
      const fiveDaySummary = get5Day(data?.list);





  return (
        
    <section className="p-8 min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-center text-green-700 mb-8">
        5-Dages Vejrudsigt
      </h1>

      {/* Input for postal code */}
      <div className="flex  justify-center mb-8">
        <input
          type="text"
          list="zipcodes"
          placeholder="Indtast postnummer"
          pattern="^\d{4}$"
          onChange={(e) => {
            setFormIsValid(e.target.checkValidity());
            setZip(e.target.value);
          }}
          className="border border-gray-300 p-2 rounded text-center w-40 focus:outline-none focus:ring-2 focus:ring-green-500"
        />



        <datalist id="zipcodes">
          {dataDAWA &&
            dataDAWA.map((p) => (
              <option key={p.postnummer.nr} value={p.postnummer.nr}>
                {p.postnummer.nr} {p.tekst}
              </option>
            ))}
        </datalist>
      </div>




      {/* Loader & Errors */}
      
      {(isLoading || isLoadingDAWA) && <Loader />}
      {(error || errorDAWA) && <p className="text-red-500 text-center">Der opstod en fejl. Prøv igen.</p>}




      {data && (
        <div className="flex flex-col lg:flex-row gap-8">


          {/* 5 dag  Container */}
          <div className="flex-1 bg-white rounded-3xl p-6 shadow-lg  ">


            {/* Sunrise / Sunset */}
            <div className="mb-6 text-center">
              <p className="text-yellow-500 font-medium">
                Solopgang: {new Date(data.city.sunrise * 1000).toLocaleTimeString()}
              </p>
              <p className="text-orange-400 font-medium">
                Solnedgang: {new Date(data.city.sunset * 1000).toLocaleTimeString()}
              </p>
            </div>

            {/* 5-Day */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
              {fiveDaySummary.map((w) => (


                <div
                  key={w.dt}
                  className="bg-green-600/90 rounded-xl p-4 text-center text-white flex flex-col items-center shadow-md hover:scale-105 transform transition duration-300">
                
                  <p className="font-bold mb-2">
                    {new Date(w.dt * 1000).toLocaleDateString("da-DK", {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                    })}
                  </p>

                  <img
                  src={`https://openweathermap.org/img/wn/${w.weather[0].icon}@2x.png`}
                  alt="vejrikon"
                  className="mx-auto"/>
               

                    
                 
                  <p className="capitalize mb-1">{w.weather[0].description}</p>
                  <p className="font-bold mb-1">{Math.round(w.main.temp)}°C</p>
                  <p className="text-sm">Fugt: {w.main.humidity}%</p>
                </div>
              ))}
            </div>
          </div>

          {/* Leaflet Map */}
          <div className="flex-1 h-[500px] border border-green-500 rounded-2xl overflow-hidden">
            <LeafletMap
              lat={data.city.coord.lat}
              lon={data.city.coord.lon}
              zoom={12}
              weather={data.city.name}
            />
          </div>
        </div>
      )}
    </section>


  )
}

export default Vejr

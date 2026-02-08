import { BrowserRouter, Routes, Route } from "react-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "./pages/Home"
import About from "./pages/About"
import News from "./pages/News"
import Contact from "./pages/Contact"
import PageNotFound from "./pages/PageNotFound"


import "./App.css"
import Layout from "./Components/Layout/Layout"
import ViborgHaveservice1 from "./pages/ViborgHaveservice/ViborgHaveservice1"
import ViborgHaveReviews from "./pages/ViborgHaveservice/ViborgHaveReviews"
import Vejr from "./pages/Weather/Vejr"
import Music from "./pages/Music/Music"
import CreateReview from "./pages/admin/createreview/CreateReview"
import LayoutAdmin from "./Components/Layout/admin/LayoutAdmin"
import HomeAdmin from "./pages/admin/HomeAdmin"
import TanStack from "./pages/TanStack Query/TanStack";
import MyApi from "./pages/myapi/MyApi";
import SletReview from "./pages/admin/createreview/SletReview";
import Practice1 from "./pages/task/Practice1";
import EnergyData from "./pages/Energy/Energy";
import CreateGame from "./pages/admin/creategame/CreateGame";
import SletGame from "./pages/admin/creategame/SletGame";

const queryClient = new QueryClient(/*{ 
  defaultOptions: {queries: {staleTime: 6000, gcTime: 10 * (60 * 1000)}} };*/)

  

function App() {
  return (
    <QueryClientProvider client={queryClient}>
     <BrowserRouter>
      <Routes>
      
        <Route path="/" element={<Layout/>}>

        <Route index element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/viborghavservice" element={<ViborgHaveservice1 />} />

        <Route path="/viborghavreviews" element={<ViborgHaveReviews />} />

        <Route path="/vejr" element={<Vejr />} />

        <Route path="/music" element={<Music />} />

        <Route path="/tanstack" element={<TanStack />} />
        <Route path="/game" element={<MyApi />} />

        <Route path="/practice" element={<Practice1 />} />

        <Route path="/energy" element={<EnergyData />} />

        

        
       
        <Route path="*" element={<PageNotFound />}/>

        </Route>


       
         {/* admin */}
     <Route path="/admin" element={ <LayoutAdmin/>}>
      
      <Route index element= {<HomeAdmin/>}/>
      <Route path="createreview" element= {<CreateReview/>}/>
      <Route path="sletreview" element= {<SletReview/>}/>

      <Route path="creategame" element= {<CreateGame/>}/>
      <Route path="sletgame" element= {<SletGame/>}/>


    
     
      </Route> 

      </Routes>
    </BrowserRouter>
   </QueryClientProvider> 
  );
}

export default App

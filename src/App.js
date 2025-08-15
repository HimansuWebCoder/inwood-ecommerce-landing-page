import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Category from "./components/Category";
import PopularProducts from "./components/PopularProducts";
import SpecialPackage from "./components/SpecialPackage";
import RoomExploreStudio from "./components/RoomExploreStudio";
import Benefits from "./components/Benefits";
import Testimonials from "./components/Testimonials";
import NewsLetter from "./components/NewsLetter";
import Footer from "./components/Footer";
import Admin from "./components/ui/admin/Admin";

function App() {
  return (
    <div className="bg-[#FDFBF8]">
         <Navigation/>
         <Hero/>
         <Category/>
         <PopularProducts/>
         <SpecialPackage/>
         <RoomExploreStudio/>
         <Benefits/>
         <Testimonials/>
         <NewsLetter/>
         <Footer/>
    </div>
  );
}

export default App;

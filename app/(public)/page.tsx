import BestSellers from "@/components/home/BestSellers";
import Categories from "@/components/home/Categories";
import Hero from "@/components/home/Hero";
import Newsletter from "@/components/home/Newsletter";
import Occasions from "@/components/home/Occasions";
import SpecialOffers from "@/components/home/SpecialOffers";
import Testimonials from "@/components/home/Testimonials";
import WhyChooseUs from "@/components/home/WhyChooseUs";


const HomePage = () => {
    return (
        <div>
           
           <Hero/>
           <Categories/>
           <BestSellers/>
           <SpecialOffers/>
           {/* <Occasions/> */}
           <WhyChooseUs/>
           <Testimonials/>
           <Newsletter/>
          
        </div>
    );
};

export default HomePage;
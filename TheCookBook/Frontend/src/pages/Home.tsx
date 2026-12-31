import { foodBowl, heroImg } from "@/assets";
import { Button } from "@/components/ui/button";
import { Plus, Minus, MoveRight, MoveRightIcon } from "lucide-react";
import { NavLink } from "react-router-dom";
import { CarouselPlugin } from "@/components/CaraouselPlugin";
import MoreInfoCard from "@/components/MoreInfoCard";
import { HomeRecipeInfo, HomeWeOffer } from "../utils/constant";
const Home = () => {
  return (
    <>
  
      <div className="w-full overflow-hidden">
    {/* hero section  */}
    <section className="md:grid md:grid-cols-5 w-full h-[80vh] items-start">
          <div className="md:col-span-2 flex items-center justify-center h-full">
          <div className=" h-60 lg:h-80 flex flex-col items-center md:items-start justify-between "> <h1 className="text-4xl lg:text-6xl font-heading text-chocolate font-bold">
              Cook better. <br /> Eat smarter.
            </h1>
            <hr className="w-20 bg-primary h-1 rounded-[1.2px] border-0"></hr>
            <div className="text-chocolate font-workSans">
              <p className="flex flex-row font-semibold md:font-normal">
                Discover recipes you actually cook <Minus />
              </p>
              <p className="font-bold md:font-normal">not just save and forget.</p>
            </div>
            <div className="flex justify-center gap-2">
              <Button variant="ghost" className="cursor-pointer p-0">
                <NavLink
                  to={"/recipes"}
                  className={
                    "border border-primary bg-primary text-white p-2 lg:px-4 rounded-lg flex justify-between items-center lg:gap-2"
                  }
                >
                  Explore Recipes <MoveRight />
                </NavLink>
              </Button>
              <Button variant="ghost" className="cursor-pointer p-0 ">
                <NavLink
                  to={"/add-recipe"}
                  className={
                    "box-border border border-chocolate text-chocolate p-2 lg:px-4 rounded-lg flex justify-between items-center lg:gap-2"
                  }
                >
                  <Plus /> Add Your Recipe{" "}
                </NavLink>
              </Button>
            </div>
            </div>
          </div>
          <div className="md:col-span-3 h-full absolute  top-0 -z-20 md:static  backdrop-grayscale-75">
            <img
              src={heroImg}
              alt="logo"
              className="w-full h-full object-cover opacity-55 md:opacity-100"
            />
          </div>
</section>

{/* slider section  */}
        <section className=" p-3 md:px-20 flex flex-col items-start justify-center bg-[#FDF8F3]">
          <div className="mt-4 gap-2">
            <h1 className="text-primary font-workSans uppercase font-bold text-[8px] md:text-[10px]">Featured Recipes</h1>
            <p className="text-chocolate font-ibmPlex text-md md:text-2xl font-bold flex items-center">A few ideas to get you started <Minus></Minus> or hungry.</p>
          </div>
          <div className="w-full flex items-center justify-center">
<CarouselPlugin/>
</div>
<div className="flex items-center gap-3 w-full justify-center">
          <Button variant='ghost' className='cursor-pointer'><NavLink to={'/recipes'} className={"bg-primary text-white p-2 lg:px-4 rounded-lg flex justify-between items-center gap-2 font-workSans"}>Why wait ? Try some recipes <MoveRightIcon/></NavLink></Button> 
</div>
        </section>

{/* moreInfo  */}
        <section className="flex flex-col items-center justify-center gap-4">
          <MoreInfoCard data={HomeRecipeInfo} Bgcolor="bg-white" />
<div className="grid grid-cols-4 items-center rounded-xl justify-between p-5 w-[80%] bg-[#FDF8F3]">
  <div className="col-span-1 ">
      <p className="font-workSans text-primary uppercase font-bold text-xs ">What we offer</p>

    <img className="w-50" src={foodBowl} alt="food"/>
</div>
             <div className="col-span-3 flex justify-center"><MoreInfoCard data={HomeWeOffer} Bgcolor="bg-[#FDF8F3]" displayOrientation="flex-col"/></div>
</div>
        </section>

        
      </div>
    </>
  );
};

export default Home;

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"

import { Card, CardContent } from "@/components/ui/card"
import { FoodCardSlider } from '../utils/constant';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { Clock, Heart, Signal } from "lucide-react";

export function CarouselPlugin() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000})
  )

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full max-w-xs md:max-w-full"
    >
      <CarouselContent className="-ml-3">
        {FoodCardSlider.map((item, index) => (
          <CarouselItem key={index} className="md:basis-1/3 md:pl-4 ">
            <div className="p-1">
              <Card>
                <CardContent className="flex flex-col h-[70vh] items-center gap-1 justify-between rounded-2xl border-0 shadow-lg/10 bg-[#FEFEFE] px-0 pt-0 pb-3">
                  <img src={item.img} alt="foodItem" className="h-60 lg:h-80 w-full object-cover rounded-tl-2xl rounded-t-2xl" />
                  <p className="text-left w-full ps-3 font-workSans text-lg font-bold">{item.name}</p>
                  <div className="flex flex-row w-full px-2  justify-between">
                    <div className="flex flex-row gap-2">
                  <p className="text-xs  flex justify-center items-center gap-1"><Clock size={12}/><span>{item.prepTime}</span></p>
                  <p className="text-xs  flex justify-center items-center gap-1"><Signal size={12} color={item.difficulty==="Easy"?"green":item.difficulty==="Medium"?"goldenrod":"red"}/><span>{item.difficulty}</span></p>
                  </div>
                  <div className="">
<Heart size={15}/>
                  </div>
</div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}

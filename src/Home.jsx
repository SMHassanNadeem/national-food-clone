// import { useState } from "react";
// import useFetch from "./useFetch"
import {Link} from "react-router-dom"
// import Skeleton from '@mui/material/Skeleton';
// import useWindowResize from "./window-resize-hook";
import CarouselFunction from "./Carousel";
import HomeGallery from "./homeGallery";
export default function Page1() {
    // const {data,loading} = useFetch('https://dummyjson.com/recipes')
    // const [loadedImages, setLoadedImages] = useState({});
    // const windowSize = useWindowResize();
    // if(loading) return  <p className="text-white">Loading....</p>
    
    return (
        <> 
            {/* <p className="text-white">width of screen is {windowSize.width}</p>
            <p className="text-white">height of screen is {windowSize.height}</p> */}
            
            <CarouselFunction/>

            <div className="xl:container m-auto relative z-3 !mt-[-120px] w-[100vw] sm:w-[100vw]">
                <ul className="flex z-30 justify-center m-auto">
                <li className="flex flex-col items-center mr-19  border-b-8 border-red-600">
                    <img loading="lazy" src="https://www.nfoods.com/app/themes/national-food/dist/images/cup-icon.svg" className="w-[40px] sm:w-[100%] height: -webkit-fill-available;" alt="" />
                    <Link className="text-white !no-underline" to={"/page1"}><p className="text-white text-sm">Our Story</p></Link>
                </li>
                <li className="flex flex-col items-center mr-19  border-b-8 border-orange-600">
                    <img loading="lazy" src="https://www.nfoods.com/app/themes/national-food/dist/images/apple-icon.svg" className="w-[40px] sm:w-[100%] height: -webkit-fill-available;" alt="" />
                    <Link className="text-white !no-underline" to={"/page1"}><p className="text-white text-sm">Our Foods</p></Link>
                </li>
                <li className="flex flex-col items-center mr-19  border-b-8 border-yellow-600">
                    <img loading="lazy" src="https://www.nfoods.com/app/themes/national-food/dist/images/chef-hat.svg" className="w-[40px] sm:w-[100%] height: -webkit-fill-available;" alt="" />
                    <Link className="text-white !no-underline" to={"/page1"}><p className="text-white text-sm">Our People</p></Link>
                </li>
                <li className="flex flex-col items-center mr-19  border-b-8 border-purple-600">
                    <img loading="lazy" src="https://www.nfoods.com/app/themes/national-food/dist/images/leaf-icon.svg" className="w-[40px] sm:w-[100%] height: -webkit-fill-available;" alt="" />
                    <Link className="text-white !no-underline" to={"/page1"}><p className="text-white text-sm">Our Impact</p></Link>
                </li>
            </ul>
            </div>
            
            <HomeGallery/>
            
            {/* <div className="flex flex-wrap justify-center container mx-auto px-4">
                {
                data.recipes.map(a=>
                    <div key={a.id} style={{border:'1px solid white'}}>
                        {
                            loadedImages[a.id]?null:
                            <Skeleton variant="rectangular" width={200} height={200} animation="wave" />
                        }
                        <img loading="lazy" style={{width:200}} onLoad={() => setLoadedImages((prev) => ({ ...prev, [a.id]: true }))} src={a.image} alt="image"/>
                        <div style={{width:200,border:'1px solid white'}}>{a.name}</div>
                    </div>
                )
                }
            </div> */}
        </>
    )
}


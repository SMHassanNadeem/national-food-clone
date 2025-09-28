import { useLayoutEffect, useState } from "react";
export default function useWindowResize(){
    const [windowSize,setWindowSize] = useState({})
    function handleResize(){
        setWindowSize({
            width:innerWidth,
            height:innerHeight
        })
    }
    useLayoutEffect(()=>{
        handleResize()
        window.addEventListener("resize",handleResize)
        return () => {
            window.removeEventListener("resize",handleResize)
        }
    },[])
    return windowSize
}
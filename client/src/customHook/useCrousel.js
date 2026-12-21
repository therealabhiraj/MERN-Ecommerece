import { useCallback, useState } from "react";

export function useCrousel(totalItems){
    const [currentIndex, setCurrentIndex] = useState(0)

    const nextSlide = useCallback(()=>{

        setCurrentIndex(currentIndex === totalItems-1 ? 0 : currentIndex+1)
    },[totalItems])

    const prevSlide = useCallback(()=>{
        setCurrentIndex(currentIndex === 0 ? totalItems-1 :currentIndex-1)
    },[totalItems])

    const goToSlide = useCallback((index)=>{
        if(index >=0 && index < totalItems){
            setCurrentIndex(index)
        }
    },[totalItems])
    
    return {
        currentIndex,
        nextSlide,
        prevSlide,
        goToSlide
    };
}
import React from 'react'
import { useState , useEffect } from 'react'
const TextChanger = () => {

    const texts=["Vishal" , "Software Engineer" , "Creative Technologist"];
    const [currentText, setCurrentText] = useState('');
    const [endValue, setendValue] = useState(true);
    const [isForward, setIsForward] = useState(true);
    const [index, setIndex] = useState(0);

    useEffect(() => {
      const intervalId = setInterval(() => {
        setCurrentText(texts[index].substring(0,endValue));
        if (isForward) {
            setendValue((prev)=>prev+1); 
        } else{
            setendValue((prev)=>prev-1);
        }
        if (endValue > texts[index].length+10) {
          setIsForward(false)  
        }
        if (endValue === 0) {
          setIsForward(true);
          setIndex((prev) => (prev + 1) % texts.length);  
        }
      }, 50 );
      
      return ()=>clearInterval(intervalId);
      
    }, [endValue,isForward,index,texts]);
    
  return (
    <div className=' text-white transition ease-in duration-300'>
         i am{" "}
         <span className="text-yellow-300">
        {currentText}
        </span>
    </div>
  );
};

export default TextChanger;

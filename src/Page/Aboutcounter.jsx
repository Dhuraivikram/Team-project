
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import img02 from "../assets/img02.jpg";
import img07 from "../assets/img07.jpg";


 export const Counter = ({ from, to, duration }) => {
  const [count, setCount] = useState(from);

  useEffect(() => {
    let start = from;       
    const end = to;
    const incrementTime = (duration * 1000) / (end - start);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [from, to, duration]);

  return (

    <motion.span
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-4xl font-bold"
    >
      {count}
    </motion.span>
  );
};

const Aboutcounter = () => {
  return (
    <div 
       style={{
          backgroundImage: ` linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.7), rgba(0,0,0,0.7)),url(${img07}`,
          
          backgroundPosition: "center",
         
        }}
     className="bg-blue-600 text-white py-12 my-20">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center px-20  my-20 md:my-20 lg:my-40 ">
        <div  className="">
        <p className=" text-lg lg:text-5xl"><Counter from={0} to={76} duration={2} /></p>  
          <p className="mt-2 text-lg lg:text-2xl">Outstanding Work Ethic</p>
        </div>
        <div>
          <Counter from={0} to={56} duration={2} />
          <p className="mt-2 text-lg">High Quality Standards</p>
        </div>
        <div>
          <Counter from={0} to={83} duration={2} />
          <p className="mt-2 text-lg">Attention To Detail</p>
        </div>
      </div>
    </div>
  );
};

export default Aboutcounter ;
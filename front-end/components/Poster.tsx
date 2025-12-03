'use client'
import { useEffect, useState } from 'react'
import Image from "next/image"
import poster2 from "../assets/images/poster2.jpg"
import poster1 from "../assets/images/poster1.jpg"
import poster3 from "../assets/images/poster3.jpg"

const posters = [poster2, poster1, poster3]

const Poster = () => {

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % posters.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);


  return (
    <div className="w-[97%] h-[75vh] my-[25px] border rounded-3xl mx-auto overflow-hidden relative">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {posters.map((src, index) => (
          <div key={index} className="w-full h-[75vh] shrink-0 relative">
            <Image
              src={src}
              alt={`Poster ${index + 1}`}
              fill
              className=" rounded-2xl"
              priority={index === 0}
            />
          </div>
        ))}
      </div>
    </div>

  )
}

export default Poster

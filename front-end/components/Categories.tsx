'use client'
import Image from "next/image"
import men from "../assets/images/men.jpg"
import women from "../assets/images/women.jpg"
import kid from "../assets/images/kid.jpg"
import formals from "../assets/images/formals.jpg"
import sneakers from "../assets/images/sneakers.jpg"
import sports from "../assets/images/sports.jpg"
import loafers from "../assets/images/loafers.jpg"

const Categories = () => {
    // "Men", "Women", "Kid", "Sneaker", "Formal", "Sports", "Loafers"

    const category = [
        {
            "id": 1,
            "name": "Men",
            "img": men
        },
        {
            "id": 2,
            "name": "Women",
            "img": women
        },
        {
            "id": 3,
            "name": "Kid",
            "img": kid
        },
        {
            "id": 4,
            "name": "Sneakers",
            "img": sneakers
        },
        {
            "id": 5,
            "name": "Formals",
            "img": formals
        },
        {
            "id": 6,
            "name": "Sports",
            "img": sports
        },
        {
            "id": 7,
            "name": "Loafers",
            "img": loafers
        }
    ]


  return (
    <div className="w-[97%] h-max bg-white mx-auto flex gap-5 py-10 px-5 rounded-3xl shadow-2xl">
        
      {category.map((item, i) => {
        return (
        <div className="w-[200px] h-[200px] flex flex-col gap-1 items-center justify-center" key={item.id}>
            <Image src={item.img} alt="image" className="h-[150px] w-[150px] rounded-full cursor-pointer hover:border-3 hover:border-orange-700"/>
            <h1>{item.name}</h1>
        </div>
      )})}
    </div>
  )
}

export default Categories

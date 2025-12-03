import Product from "./Product"

const products = [
    {
        "id": 1,
        "name": "product1",
        "category": "Men",
        "price": 3000,
        "desc" : "Something",
        "img": ""
    },
    {
        "id": 2,
        "name": "product2",
        "category": "Men",
        "price": 3000,
        "desc" : "Something",
        "img": ""
    },
    {
        "id": 3,
        "name": "product3",
        "category": "Men",
        "price": 3000,
        "desc" : "Something",
        "img": ""
    },
    {
        "id": 4,
        "name": "product4",
        "category": "Men",
        "price": 3000,
        "desc" : "Something",
        "img": ""
    },
    {
        "id": 5,
        "name": "product5",
        "category": "Men",
        "price": 3000,
        "desc" : "Something",
        "img": ""
    },
    {
        "id": 6,
        "name": "product6",
        "category": "Men",
        "price": 3000,
        "desc" : "Something",
        "img": ""
    },
    {
        "id": 1,
        "name": "product1",
        "category": "Men",
        "price": 3000,
        "desc" : "Something",
        "img": ""
    },
    {
        "id": 2,
        "name": "product2",
        "category": "Men",
        "price": 3000,
        "desc" : "Something",
        "img": ""
    },
    {
        "id": 3,
        "name": "product3",
        "category": "Men",
        "price": 3000,
        "desc" : "Something",
        "img": ""
    },
    {
        "id": 4,
        "name": "product4",
        "category": "Men",
        "price": 3000,
        "desc" : "Something",
        "img": ""
    },
    {
        "id": 5,
        "name": "product5",
        "category": "Men",
        "price": 3000,
        "desc" : "Something",
        "img": ""
    },
    {
        "id": 6,
        "name": "product6",
        "category": "Men",
        "price": 3000,
        "desc" : "Something",
        "img": ""
    },
]

const Products = () => {
  return (
    <div className="h-max w-[97%] mx-auto my-7 bg-[#ffffff] rounded-3xl flex gap-5 flex-wrap justify-center py-10">
        {products.map((item, i) => {
           return (
                <Product key={i} id={item.id} name={item.name} price={item.price} category={item.category} description={item.desc}/>
            )
        })}
    </div>
  )
}

export default Products

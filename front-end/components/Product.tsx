interface Props {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  img: string;
}

const Product = ({name, id, price, category, description} : Props) => {
  return (
    <div className="w-[300px] h-[250px] border-amber-600 border rounded-2xl  cursor-pointer" key={id}>
      <h1>{name}</h1>
      <h1>{category}</h1>
      <h1>{description}</h1>
      <h1>{price}</h1>
    </div>
  )
}

export default Product

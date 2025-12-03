import Categories from "@/components/Categories";
import Footer from "@/components/Footer";
import Poster from "@/components/Poster";
import Products from "@/components/Products";


export default function Home() {
  return (
    <div className="w-full min-h-screen">
      <Poster/>
      <Categories/>
      <Products/>
      <Footer/>
    </div>
  )
}

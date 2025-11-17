import Header from "./components/invento/Header"
import Create from "./components/invento/Create"
import Product from "./components/invento/Product"
import Footer from "./components/Footer"
import { useEffect,useContext } from "react"
import { ProductsContext } from "./context/ProductsContext"
const Invento = ()=>{
    const {products} = useContext(ProductsContext)
    // all your logic goes here
    useEffect(()=>{
        console.log('I ran')
    },[products])
    return (
        <div className="container">
           <Header/>
           <Create/>
           <Product/>
           <Footer/>
        </div>
    )
}
export default Invento
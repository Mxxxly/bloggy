import { createContext,use,useState } from "react";

const ProductsContext = createContext();
const ProductProvider = ({children})=>{
    // assumes we sent a request to endppoint and returns data below
    const dummy = [
        {
            id:1,
            name:'Hp Laptop',
            qty:5

        },
        {
            id:2,
            name:"Dell laptop",
            qty:3
        }
    ]
    const [products, setProducts] = useState(dummy);
    return(
        <ProductsContext.Provider value={{products,setProducts}}>
            {children}
        </ProductsContext.Provider>
    )
}

export {ProductsContext,ProductProvider}
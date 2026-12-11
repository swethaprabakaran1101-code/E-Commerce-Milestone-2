import { useEffect, useState} from "react";
import { useParams, Link } from "react-router-dom";
export const ProductListing = ()=>{
    let [products, setProducts] = useState([]);   
    let params = useParams();  
    useEffect(()=>{
        console.log(params.category);
        if(params.category){
            fetch(`https://fakestoreapi.com/products/category/${params.category}`)
            .then(response => response.json())
            .then(data => setProducts(data))
           }else{
            fetch("https://fakestoreapi.com/products?limit=6&sort=desc")
            .then(response => response.json())
            .then(data => setProducts(data))
           }
    },[params.category])

    return(<>
        <h2>Product Listing</h2>
       <section id="gallary">
           {products.map(product=><div><img src={product.image} alt="no image"/>
               <ul>
                <li>{product.title}</li>
                <li>Price Rs. {product.price}</li>
                <li>Rating {product.rating?.rate}</li>
                <li><Link to={`/product/${product.id}`}>View Details</Link></li>
               </ul></div>)}
        
       </section>
    </>)
}

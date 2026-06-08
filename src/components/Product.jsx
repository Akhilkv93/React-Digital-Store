
import { useState } from 'react'
import './Product.css'

export default function Product(props){

    return(
        <div className="product">
           <img src={props.item.imgUrl} alt="" />
          <div className="sec">
<h4>{props.item.title}</h4>
     <button
     onClick={()=>{
        props.counterFn()
     }}
     style={{cursor:'pointer', backgroundColor:'YELLOW',padding:"2PX 4PX",border:'none'}} 
     >add to whishlist</button>
          </div>
           
        </div>
    )
}
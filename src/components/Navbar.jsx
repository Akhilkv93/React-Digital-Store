import { useState } from "react"

export default function Navbar(props){
    let [value,setValue]=useState('')
    return(
        <div className="navabar" style={{backgroundColor:"white", height:"10vh",display:"flex",justifyContent:'space-around',alignItems:'center'}}>
         <h2>Digital Store</h2>
         
         <input 
         value={value} onChange={(e)=>{
         setValue(e.target.value)
         props.inputs(value)
         }}
          type="text" placeholder="search" />
          <p style={{color:"black"}}>whishlist {props.count}</p>
        </div>
    )
}
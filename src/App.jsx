import { useState } from 'react'

import './App.css'
import Product from './components/Product';
import Navbar from './components/Navbar';
 const mobilePhones = [
  {
    id: 1,
    title: "iPhone 15 Pro",
    price: 999.99,
    imgUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bW9iaWxlfGVufDB8fDB8fHww"
  },
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra",
    price: 1199.99,
    imgUrl: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG1vYmlsZXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 3,
    title: "Google Pixel 8 Pro",
    price: 799.99,
    imgUrl: "https://images.unsplash.com/photo-1529653762956-b0a27278529c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1vYmlsZXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 4,
    title: "OnePlus 12",
    price: 699.99,
    imgUrl: "https://images.unsplash.com/photo-1592890288564-76628a30a657?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bW9iaWxlfGVufDB8fDB8fHww"
  },
  {
    id: 5,
    title: "Xiaomi 14 Ultra",
    price: 899.99,
    imgUrl: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bW9iaWxlc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 6,
    title: "Asus ROG Phone 8",
    price: 1099.99,
    imgUrl: "https://images.unsplash.com/photo-1622782914767-404fb9ab3f57?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bW9iaWxlc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 7,
    title: "Sony Xperia 1 VI",
    price: 1299.99,
    imgUrl: "https://images.unsplash.com/photo-1551721434-8b94ddff0e6d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1vYmlsZXN8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 8,
    title: "Nothing Phone (2)",
    price: 599.99,
    imgUrl: "https://images.unsplash.com/photo-1706372124814-417e2f0c3fe0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG1vYmlsZXN8ZW58MHx8MHx8fDA%3D"
  }
];
function App() {
const[items,setItems]=useState(mobilePhones);
const[count,setCount]=useState(0)

function inputValue(value){


 let filtered= mobilePhones.filter((mobile)=>{

    return mobile.title.toLowerCase().includes(value.toLowerCase());
  }
)
setItems(filtered);

}

function whishlistCounter(){
 setCount(count+1)
}
  return (
    <div>
      <Navbar inputs={inputValue} count={count} />
     <div className="products">
     {
      items.map((mobile,index)=>{
return <Product key={index} item={mobile} counterFn={whishlistCounter}/>
      })
     }
     </div>
    </div>
  )
}

export default App

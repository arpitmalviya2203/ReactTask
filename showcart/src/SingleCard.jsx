import React,{useContext} from 'react'
import ProductContext from './ProductContext'
import './SingleCard.css';


export default function SingleCard({product}) {

    const {data,setData} = useContext(ProductContext);

    const handleRemove = () =>{
        const updatedData = data.filter((item) => item.id!== product.id);
        setData(updatedData);
    }

  return (
    <>
    <div className="card-body">
        <button className="remove-btn" onClick={handleRemove} >X</button>
        <div className="content">
            <p className="user-id">ID No. : {product.id}</p>
            <p className="card-title">{product.title.substr(0,30)}</p>
            <p className="card-desc">Description :{product.body.substr(0,100)}</p>
        </div>
        

    </div>
    </>
  )
}

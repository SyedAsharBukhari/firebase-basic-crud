import React, { useState } from 'react'

const Editproduct = ({products, onclose, onUpdate}) => {

  const [names, setname] = useState(products.name);
  const [prices, setprice] = useState(products.price);

  


  const handlesubmit = (e) => {
 e.preventDefault()
 onUpdate({
    id: products.id,
    name: names,
    price: prices,
 })
  }

    return (
    <div>
      <h1>edit product</h1>
       <form onSubmit={handlesubmit}>
    <input type='text' name='name' value={names} onChange={(e) => setname(e.target.value)} placeholder='enter name here'/>
    <input type='number' name='price' value={prices} placeholder='enter price here' onChange={(e) => setprice(e.target.value)}/>
    <button type='submit'>submit</button>
    <button onClick={onclose}>close</button>
       </form>

    
    </div>
  )
}

export default Editproduct

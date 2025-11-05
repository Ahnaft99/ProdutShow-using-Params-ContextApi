import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { ApiData } from '../Component/ContextApi'


const ProductDetails = () => {
  const {id} = useParams()
  const data = useContext(ApiData)
  const product = data.find(item => item.id === parseInt(id))


  if(!product)
    return <h2>Product not found</h2>
  // const { id } = useParams()              
  // const data = useContext(ApiData)         
  // const product = data.find(item => item.id === parseInt(id))

  // if (!product) {
  //   return <h2 className="text-center text-red-500 text-xl mt-10">Product not found</h2>
  // }

  return (
    <div className="max-w-4xl mx-auto py-10 px-5">
      <div className="flex flex-col md:flex-row gap-10">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="rounded-lg w-full md:w-1/2 object-cover shadow-md"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-3">{product.title}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-lg font-semibold text-green-600 mb-2">
            Price: ${product.price}
          </p>
          <p className="text-sm text-gray-500">Category: {product.category}</p>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails

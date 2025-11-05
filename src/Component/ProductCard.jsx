import React, { useContext, useEffect, useState } from 'react'
import { ApiData } from './ContextApi'
import { Link } from 'react-router-dom'


const ProductCard = () => {
  const data = useContext(ApiData)
  let [loading, setLoading] = useState(true)

  useEffect(() => {
    
    if (data.length > 0) {
      setLoading(false)
    }
  }, [data])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin">vLoading...</div>
      </div>
    )
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Customers also purchased
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {data.map((item) => (
            <div key={item.id} className="group relative">
              <Link to={`/product/${item.id}`}>
              <img src={item.thumbnail}  className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
                />
                <div className="mt-4 flex justify-between">
                  <div>
                    <h3 className="text-sm text-gray-700">{item.title}</h3>
                    <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                  </div>
                  <p className="text-sm font-medium text-gray-900">${item.price}</p>
                </div>
              </Link>
              
              
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductCard

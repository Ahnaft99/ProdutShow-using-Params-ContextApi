import axios from 'axios'
import React, { useEffect, useState, createContext } from 'react'

export const ApiData = createContext()

const ContextApi = ({ children }) => {
  const [info, setInfo] = useState([])

  const getData = () => {
    axios.get("https://dummyjson.com/products").then((response) => {
      setInfo(response.data.products)
    })
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <ApiData.Provider value={info}>{children}</ApiData.Provider>
  )
}

export default ContextApi

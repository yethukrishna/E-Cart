import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from "../components/Header"
import { fetchProducts } from '../redux/slices/productSlice'
import { useDispatch, useSelector } from 'react-redux'

const Home = () => {
  const dispatch = useDispatch()
  const { allproducts, loading, errorMsg } = useSelector(state => state.productReducer)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  // Pagination
  const [currentPage,setCurrentPage] = useState(1)
  const productPerPage = 8
  const totalPages = Math.ceil(allproducts?.length / productPerPage)
  const currentPageLastIndex = currentPage * productPerPage  // 8
  const currentPageFirstIndex = currentPageLastIndex - productPerPage  //0
  const visibleProducts = allproducts?.slice(currentPageFirstIndex,currentPageLastIndex)

  const navigateNext = ()=>{
    if(currentPage!=totalPages){
      setCurrentPage(currentPage+1)
    }
  }

  const navigateBack = ()=>{
    if(currentPage!=1){
      setCurrentPage(currentPage-1)
    }
  }

  // store all products in sessionStorage
  useEffect(() => {
    if (allproducts?.length > 0) {
      sessionStorage.setItem("allproducts", JSON.stringify(allproducts))
      console.log("Products saved in sessionStorage ✅")
    }
  }, [allproducts])

  return (
    <>
      <Header insideHome={true} />
      <div style={{ paddingTop: '100px' }} className='container px-4 mx-auto'>
        {loading ? (
          <div className='flex justify-center items-center my-5 text-lg'>
            <img
              width={'70px'}
              height={'80px'}
              src="https://mir-s3-cdn-cf.behance.net/project_modules/disp/cd514331234507.564a1d2324e4e.gif"
              alt="loading"
            />
            <span className='ml-2'>Loading...</span>
          </div>
        ) : errorMsg ? (
          <div className='flex justify-center items-center font-bold text-red-600 my-5 text-lg'>
            {errorMsg}
          </div>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
            {allproducts?.length > 0 ? (
              visibleProducts.map((product) => (
                <div key={product?.id} className='rounded border p-2 shadow hover:shadow-lg transition'>
                  <img
                    width={'100%'}
                    height={'200px'}
                    src={product?.thumbnail}
                    alt={product?.title}
                    className='object-cover rounded'
                  />
                  <div className='text-center mt-2'>
                    <h3 className='text-xl font-bold'>{product?.title}</h3>
                    <Link
                      to={`/view/${product?.id}`}
                      className='bg-violet-600 rounded p-1 mt-3 text-white inline-block hover:bg-violet-700 transition'
                    >
                      View More...
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className='flex justify-center items-center font-bold text-red-600 my-5 text-lg col-span-4'>
                Products not found
              </div>
            )}
          </div>
        )}
          {/* pagination */}
          <div className='text-2xl text-center font-bold mt-20'>
            <span onClick={navigateBack} className='cursor-pointer'><i className='fa-solid fa-backward  me-5'>  </i></span>
            <span>{currentPage}  of  {totalPages}</span>
            <span onClick={navigateNext} className='cursor-pointer'><i className='fa-solid fa-forward me-5'>    </i></span>
          </div>
      </div>
    </>
  )
}

export default Home

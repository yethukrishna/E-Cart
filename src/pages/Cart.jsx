import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { incrementQuantity, decrementQuantity, removeFromCart, emptyCart } from '../redux/slices/cartSlice' // ✅ import actions

const Cart = () => {
  const dispatch = useDispatch()
  const userCart = useSelector(state => state.cartReducer)
  const [cartTotal, setCartTotal] = useState(0)

  useEffect(() => {
    if (userCart?.length > 0) {
      const total = userCart
        .map(item => item.totalPrice)
        .reduce((a, b) => a + b, 0)
      setCartTotal(total)
    } else {
      setCartTotal(0)
    }
  }, [userCart])

  return (
    <>
      <Header />
      <div style={{ paddingTop: '100px' }} className='px-5'>
        {userCart?.length > 0 ? (
          <>
            <h1 className='text-5xl font-bold text-blue-600'>Cart Summary</h1>
            <div className='grid grid-cols-3 gap-4 mt-5'>
              {/* Cart Items */}
              <div className='col-span-2 border rounded p-5 shadow'>
                <table className='table-auto w-full'>
                  <thead>
                    <tr>
                      <td className='font-semibold'>#</td>
                      <td className='font-semibold'>Name</td>
                      <td className='font-semibold'>Image</td>
                      <td className='font-semibold'>Quantity</td>
                      <td className='font-semibold'>Price</td>
                      <td className='font-semibold'>...</td>
                    </tr>
                  </thead>
                  <tbody>
                    {userCart?.map((product, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{product?.title}</td>
                        <td>
                          <img
                            width='70px'
                            height='70px'
                            src={product?.thumbnail}
                            alt=''
                            className='rounded'
                          />
                        </td>
                        <td>
                          <div className='flex items-center'>
                            <button
                              onClick={() =>
                                dispatch(decrementQuantity(product?.id))
                              }
                              className='px-2 py-1 border rounded'
                            >
                              -
                            </button>
                            <input
                              value={product?.quantity}
                              type='text'
                              className='border p-1 rounded m-2 w-12 text-center'
                              readOnly
                            />
                            <button
                              onClick={() =>
                                dispatch(incrementQuantity(product?.id))
                              } // ✅ wrapped in arrow function
                              className='font-bold px-2 py-1 border rounded'
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td>${product?.totalPrice.toFixed(2)}</td>
                        <td>
                          <button
                            onClick={() => dispatch(removeFromCart(product?.id))}
                            className='text-red-700'
                          >
                            <i className='fa-solid fa-trash'></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className='float-right mt-4'>
                  <button
                    onClick={() => dispatch(emptyCart())}
                    className='bg-red-600 rounded p-2 text-white'
                  >
                    Empty Cart
                  </button>
                  <Link
                    to={'/'}
                    className='bg-blue-600 ms-3 rounded p-2 text-white'
                  >
                    Shop More
                  </Link>
                </div>
              </div>

              {/* Total Section */}
              <div className='col-span-1'>
                <div className='border rounded shadow p-5'>
                  <h2 className='text-2xl font-bold'>
                    Total Amount:{' '}
                    <span className='text-red-600'>
                      ${cartTotal.toFixed(2)}
                    </span>
                  </h2>
                  <button className='bg-green-600 rounded p-2 text-white w-full mt-4'>
                    Checkout
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          // Empty cart section
          <div className='text-center py-20'>
            <h2 className='text-3xl font-bold text-gray-700'>
              Your Cart is Empty 🛒
            </h2>
            <p className='mt-3 text-gray-500'>
              Looks like you haven't added anything yet.
            </p>
            <Link
              to='/'
              className='bg-blue-600 mt-5 inline-block rounded p-3 text-white font-semibold'
            >
              Shop Now
            </Link>
          </div>
        )}
      </div>
    </>
  )
}

export default Cart

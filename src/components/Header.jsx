import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchProduct } from '../redux/slices/productSlice' // ✅ Added import

const Header = ({ insideHome }) => {
  const dispatch = useDispatch()
  const userWishlist = useSelector(state => state.wishlistReducer)
  const userCart = useSelector(state => state.cartReducer)

  return (
    <nav className='flex items-center justify-between bg-gray-900 fixed w-full p-5 text-white shadow-md z-50'>
      {/* Logo */}
      <Link className='text-2xl font-bold flex items-center' to={'/'}>
        <i className='fa-solid fa-truck-fast text-violet-400 mr-2'></i>
        Daily Cart
      </Link>

      {/* Right Section */}
      <ul className='flex items-center'>
        {insideHome && (
          <li className='list-none inline-block px-5'>
            <input
              onChange={e => dispatch(searchProduct(e.target.value))}
              style={{ width: '300px' }}
              className='rounded bg-gray-800 border border-violet-500 p-2 focus:outline-none focus:ring-2 focus:ring-violet-400 text-white placeholder-gray-400'
              placeholder='Search products...'
              type='text'
            />
          </li>
        )}

        <li className='list-none inline-block px-5'>
          <Link to={'/wishlist'} className='flex items-center'>
            <i className='fa-solid fa-heart text-red-500 mr-2'></i>
            Wishlist
            <span className='bg-violet-600 text-white rounded-full px-2 py-0.5 ml-2 text-xs'>
              {userWishlist?.length}
            </span>
          </Link>
        </li>

        <li className='list-none inline-block px-5'>
          <Link to={'/cart'} className='flex items-center'>
            <i className='fa-solid fa-cart-plus text-green-500 mr-2'></i>
            Cart
            <span className='bg-violet-600 text-white rounded-full px-2 py-0.5 ml-2 text-xs'>
              {userCart?.length}
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Header

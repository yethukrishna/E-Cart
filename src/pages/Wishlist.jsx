import React from 'react';
import Header from '../components/Header';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem } from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice'; // ✅ FIXED: import added

const Wishlist = () => {
  const dispatch = useDispatch();
  const userWishlist = useSelector(state => state.wishlistReducer);
  const userCart = useSelector(state => state.cartReducer);

  const handleCart = (product) => {
    const existingProduct = userCart?.find(item => item?.id === product?.id);
    if (existingProduct) {
      dispatch(addToCart(product));
      alert('Product Quantity Increased!');
    } else {
      dispatch(addToCart(product));
      alert('Product added to Cart!');
    }
  };

  return (
    <>
      <Header />
      <div style={{ paddingTop: '100px' }} className='px-5'>
        {userWishlist?.length > 0 ? (
          <>
            <h1 className='text-4xl font-bold text-blue-700 mb-4'>My Wishlist</h1>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
              {userWishlist.map(product => (
                <div key={product?.id} className='rounded border p-3 shadow hover:shadow-lg transition'>
                  <img
                    width={'100%'}
                    height={'200px'}
                    src={product?.thumbnail}
                    alt={product?.title}
                    className='object-cover rounded'
                  />
                  <div className='text-center mt-2'>
                    <h3 className='text-xl font-bold'>{product?.title}</h3>
                    <div className='flex justify-evenly mt-3'>
                      <button
                        onClick={() => dispatch(removeItem(product?.id))}
                        className='text-xl hover:scale-110 transition'
                      >
                        <i className="fa-solid fa-heart-circle-xmark text-red-700"></i>
                      </button>
                      <button
                        onClick={() => handleCart(product)}
                        className='text-xl hover:scale-110 transition'
                      >
                        <i className="fa-solid fa-heart-circle-plus text-green-700"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className='flex flex-col justify-center items-center h-screen text-center'>
            <img
              className='w-[300px] mb-4'
              src="https://www.unboxindustry.com/assets/images/wishlistEmpty.png"
              alt="Empty wishlist"
            />
            <h2 className='text-2xl font-semibold text-gray-600'>Your Wishlist is Empty!</h2>
            <p className='text-gray-500 mt-2'>Start adding your favorite items ❤️</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Wishlist;

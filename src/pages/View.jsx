import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist } from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice';

const View = () => {
  const dispatch = useDispatch();

  const userWishlist = useSelector(state => state.wishlistReducer);
  const userCart = useSelector(state => state.cartReducer);

  const [product, setProduct] = useState({});
  const { id } = useParams();

  // ✅ Add to Wishlist handler
  const handleWishlist = () => {
    const existingProduct = userWishlist?.find(item => item?.id == id);
    if (existingProduct) {
      alert('Already Exists in Wishlist');
    } else {
      dispatch(addToWishlist(product));
      alert('Item added to Wishlist!');
    }
  };

  // ✅ Add to Cart handler
  const handleCart = () => {
    const existingProduct = userCart?.find(item => item?.id == id);
    if (existingProduct) {
      dispatch(addToCart(product)); // still dispatch (increments qty)
      alert('Product Quantity Increased!');
    } else {
      dispatch(addToCart(product));
      alert('Product added to Cart!');
    }
  };

  useEffect(() => {
    if (sessionStorage.getItem('allproducts')) {
      const allproducts = JSON.parse(sessionStorage.getItem('allproducts'));
      const selectedProduct = allproducts.find(item => item.id == id);
      setProduct(selectedProduct);
    }
  }, [id]);

  return (
    <>
      <Header />

      <div className='pt-[100px] px-5'>
        <div className='flex flex-col mx-5 mt-10'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-10 items-start'>

            {/* Left section */}
            <div className='flex flex-col items-center space-y-4'>
              <img
                width='350px'
                src={product?.thumbnail}
                alt={product?.title || 'Product'}
                className='rounded-lg shadow-md'
              />

              <div className='flex justify-center gap-6'>
                <button
                  onClick={handleWishlist}
                  className='bg-blue-600 hover:bg-blue-700 rounded text-white px-4 py-2 transition'
                >
                  ADD TO WISHLIST
                </button>
                <button
                  onClick={handleCart}
                  className='bg-green-600 hover:bg-green-700 rounded text-white px-4 py-2 transition'
                >
                  ADD TO CART
                </button>
              </div>
            </div>

            {/* Right section */}
            <div className='space-y-3 text-black'>
              <h3 className='font-bold'>PID: {product?.id}</h3>
              <h3 className='font-bold text-5xl'>{product?.title}</h3>
              <h3 className='font-bold text-red-600 text-2xl'>${product?.price}</h3>

              <h3>Brand: {product?.brand}</h3>
              <h3>Category: {product?.category}</h3>

              <p className='leading-relaxed'>
                <span className='font-bold'>Description: </span>
                {product?.description}
              </p>

              <h3 className='font-bold mt-5'>Client Reviews</h3>
              {product?.reviews?.length > 0 ? (
                product?.reviews?.map((item, index) => (
                  <div key={index} className='shadow border rounded p-2 mb-2'>
                    <h5>
                      <span className='font-bold'>{item?.reviewerName}</span> :{' '}
                      <span>{item?.comment}</span>
                    </h5>
                    <p>
                      Rating: {item?.rating}{' '}
                      <i className='fa-solid fa-star text-yellow-400'></i>
                    </p>
                  </div>
                ))
              ) : (
                <div className='font-bold text-red-600'>No Reviews Yet</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default View;

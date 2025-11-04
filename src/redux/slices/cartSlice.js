import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const existingProduct = state.find(item => item.id === action.payload.id)

      if (existingProduct) {
        existingProduct.quantity += 1
        existingProduct.totalPrice = existingProduct.price * existingProduct.quantity
      } else {
        state.push({
          ...action.payload,
          quantity: 1,
          totalPrice: action.payload.price
        })
      }
    },

    removeFromCart: (state, action) => {
      return state.filter(item => item.id !== action.payload)
    },

    decrementQuantity: (state, action) => {
      const product = state.find(item => item.id === action.payload)
      if (product) {
        if (product.quantity > 1) {
          product.quantity -= 1
          product.totalPrice = product.price * product.quantity
        } else {
          // remove item if quantity reaches zero
          return state.filter(item => item.id !== action.payload)
        }
      }
    },

    incrementQuantity: (state, action) => {
      const existingProduct = state.find(item => item.id === action.payload)
      if (existingProduct) {
        existingProduct.quantity += 1
        existingProduct.totalPrice = existingProduct.price * existingProduct.quantity
      }
    },

    emptyCart: () => {
      return []
    }
  },
})

export const {
  addToCart,
  removeFromCart,
  decrementQuantity,
  incrementQuantity,
  emptyCart
} = cartSlice.actions

export default cartSlice.reducer

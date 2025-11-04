import { createSlice } from '@reduxjs/toolkit'

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: [],
  reducers: {
    addToWishlist: (state, actionFromView) => {
      // Prevent duplicates
      const exists = state.find(item => item.id === actionFromView.payload.id)
      if (!exists) {
        state.push(actionFromView.payload)
      }
    },
    removeItem: (state, actionFromWishlist) => {
      return state.filter(item => item.id !== actionFromWishlist.payload)
    }
  },
})

export const { addToWishlist, removeItem } = wishlistSlice.actions
export default wishlistSlice.reducer

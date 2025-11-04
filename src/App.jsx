import { Route, Routes } from "react-router-dom"
import Footer from "./components/Footer"
import Pnf from "./pages/Pnf"
import Home from "./pages/Home"
import Wishlist from "./pages/Wishlist"
import Cart from "./pages/Cart"
import View from "./pages/View"

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/wishlist" element={<Wishlist/>}></Route>
        <Route path="/cart" element={<Cart/>}></Route>
        <Route path="/view/:id" element={<View />} />
        <Route path="/*" element={<Pnf/>}></Route>
      </Routes>
      <Footer/>
    </>
  )
}

export default App

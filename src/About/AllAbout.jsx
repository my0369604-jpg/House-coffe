import React from 'react'
import AllCompo from '../Compo/AllCompo'
import Footer from '../Compo/Footer'
import FtcoAbout from './FtcoAbout'
import { CartProvider } from 'react-use-cart'


function AllAbout() {
  return (
    <CartProvider>

<AllCompo/>
<FtcoAbout/>
<Footer/>

    </CartProvider>
  )
}

export default AllAbout
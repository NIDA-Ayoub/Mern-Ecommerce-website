import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { ProductProvider } from './context/ProductContext.jsx'
import { CategoryProvider } from './context/CategoryContext.jsx'
import { OrderProvider } from './context/OrderContext.jsx'
import { WishlistProvider } from './context/WishlistContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { UserProvider } from './context/UserContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <UserProvider>
  <CartProvider>
  <WishlistProvider>
  <OrderProvider>
  <CategoryProvider>
    <ProductProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ProductProvider>
    </CategoryProvider>
    </OrderProvider>
    </WishlistProvider>
    </CartProvider>
    </UserProvider>
  </BrowserRouter>

  ,
)

import React from 'react'
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Route, Routes } from 'react-router-dom';
import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { Categories } from './pages/Categories';
import { CategoryProduct } from './pages/CategoryProduct';
import { WishList } from './pages/WishList';
import { Cart } from './pages/Cart';
import { Profile } from './pages/Profile';
import { Dashboard } from './admin/pages/Dashboard';
import AdminRoute from './routes/AdminRoute';
import { AdminLayout } from './admin/layouts/AdminLayout';
import { Products } from './admin/pages/Products';
import { AddProduct } from './admin/pages/AddProduct';
import { EditProduct } from './admin/pages/EditProduct';
import { AdminOrders } from './admin/pages/AdminOrders';
import { AdminCategories } from './admin/pages/AdminCategories';
import { User } from './admin/pages/User';
import { AddCategory } from './admin/pages/AddCategory';
import { EditCategory } from './admin/pages/EditCategory';
import { Checkout } from './pages/Checkout';
import { Orders } from './pages/Orders';
import { OrderDetails } from './pages/OrderDetails';
import { AdminOrderDetails } from './admin/pages/AdminOrderDetails';

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/category/:id" element={<CategoryProduct />} />
        <Route path="/wishlist" element={<WishList />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/:id" element={<OrderDetails />} />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="add-product" element={<AddProduct />} />
          <Route path="edit-product/:id" element={<EditProduct />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="/admin/orders/:id" element={<AdminOrderDetails />} />
          <Route path="/admin/users" element={<User />} />
        </Route>
        
        <Route path="/admin/categories" element={<AdminCategories />} />

        <Route
          path="/admin/categories/add"
          element={<AddCategory />}
        />

        <Route
          path="/admin/categories/edit/:id"
          element={<EditCategory />}
        />



      </Routes>
    </div>
  );
};

export default App;

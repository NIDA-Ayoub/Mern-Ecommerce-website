import express from 'express'
const app =express();
import dns from 'dns'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import productRoutes from './routes/productRoutes.js'
import categoryRoutes from './routes/categoryRoutes.js'
import cartRoutes from './routes/cartRoutes.js'
import wishlistRoutes from './routes/wishlistRoutes.js'
import orderRoutes from './routes/orderRoutes.js'

import cors from 'cors'
import { connectDB } from './config/db.js';
dotenv.config();
dns.setServers(["1.1.1.1","8.8.8.8"])

const PORT=process.env.PORT || 5000;
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/users',authRoutes);
app.use('/api/products',productRoutes);
app.use('/api/category',categoryRoutes);
app.use('/api/cart',cartRoutes);
app.use('/api/wishlist',wishlistRoutes);
app.use('/api/order',orderRoutes);

connectDB();

app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);
    
})
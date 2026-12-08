import express from 'express'; import cors from 'cors'; import helmet from 'helmet'; import morgan from 'morgan'; import rateLimit from 'express-rate-limit'; import {createProxyMiddleware} from 'http-proxy-middleware'; import dotenv from 'dotenv';
dotenv.config(); const app=express(); app.use(helmet()); app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5173'})); app.use(morgan('combined')); app.use(rateLimit({windowMs:900000,max:200}));
app.get('/health',(_q,r)=>r.json({gateway:'ok',services:{auth:process.env.AUTH_SERVICE_URL||'http://localhost:4001',users:process.env.USER_SERVICE_URL||'http://localhost:4002',projects:process.env.PROJECT_SERVICE_URL||'http://localhost:4003'}}));
app.use('/api/auth',createProxyMiddleware({target:process.env.AUTH_SERVICE_URL||'http://localhost:4001',changeOrigin:true,pathRewrite:{'^/api/auth':''}}));
app.use('/api/users',createProxyMiddleware({target:process.env.USER_SERVICE_URL||'http://localhost:4002',changeOrigin:true,pathRewrite:{'^/api/users':''}}));
app.use('/api/projects',createProxyMiddleware({target:process.env.PROJECT_SERVICE_URL||'http://localhost:4003',changeOrigin:true,pathRewrite:{'^/api/projects':''}}));
app.use((err:any,_q:any,res:any,_n:any)=>res.status(503).json({message:'A service is temporarily unavailable'}));
app.listen(Number(process.env.PORT||4000),()=>console.log('API Gateway on 4000'));

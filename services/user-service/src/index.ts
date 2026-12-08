import express from 'express'; import mongoose from 'mongoose'; import cors from 'cors'; import helmet from 'helmet'; import rateLimit from 'express-rate-limit'; import jwt from 'jsonwebtoken'; import dotenv from 'dotenv';
dotenv.config(); const app=express(); app.use(helmet()); app.use(cors()); app.use(express.json()); app.use(rateLimit({windowMs:900000,max:100}));
const User=mongoose.model('PlatformUser',new mongoose.Schema({name:{type:String,required:true},email:{type:String,required:true,unique:true},role:{type:String,default:'member'}},{timestamps:true}));
function auth(req:any,res:any,next:any){try{const h=req.headers.authorization||'';req.user=jwt.verify(h.replace(/^Bearer /,''),process.env.JWT_SECRET||'local-development-secret-change-me');next()}catch{return res.status(401).json({message:'Unauthorized'})}}
app.get('/health',(_q,r)=>r.json({service:'user-service',status:'ok'}));
app.get('/me',auth,async(req:any,res)=>{const u=await User.findById(req.user.sub).select('-__v'); if(!u)return res.status(404).json({message:'Profile not found'});res.json(u)});
app.get('/',auth,async(req:any,res)=>{if(req.user.role!=='admin')return res.status(403).json({message:'Admin access required'});res.json(await User.find().select('-__v').sort({createdAt:-1}).limit(100))});
const port=Number(process.env.PORT||4002); mongoose.connect(process.env.MONGO_URI||'mongodb://localhost:27017/enterprise_platform').then(()=>app.listen(port,()=>console.log(`User service on ${port}`))).catch(e=>{console.error(e);process.exit(1)});

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
app.use(helmet()); app.use(cors({origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173'}));
app.use(express.json({limit:'20kb'})); app.use(rateLimit({windowMs:15*60*1000,max:100}));
const User = mongoose.model('PlatformUser', new mongoose.Schema({
 name:{type:String,required:true,trim:true}, email:{type:String,required:true,unique:true,lowercase:true},
 passwordHash:{type:String,required:true}, role:{type:String,enum:['admin','member'],default:'member'}
},{timestamps:true}));
const secret = process.env.JWT_SECRET || 'local-development-secret-change-me';
app.get('/health',(_req,res)=>res.json({service:'auth-service',status:'ok'}));
app.post('/register',[body('name').trim().isLength({min:2,max:80}),body('email').isEmail().normalizeEmail(),body('password').isLength({min:10,max:100})],async(req,res)=>{
 const errors=validationResult(req); if(!errors.isEmpty()) return res.status(400).json({errors:errors.array()});
 try {
  const count=await User.countDocuments(); const passwordHash=await bcrypt.hash(req.body.password,12);
  const user=await User.create({name:req.body.name,email:req.body.email,passwordHash,role:count===0?'admin':'member'});
  const token=jwt.sign({sub:user.id,role:user.role},secret,{expiresIn:'2h'});
  res.status(201).json({token,user:{id:user.id,name:user.name,email:user.email,role:user.role}});
 } catch(e:any){res.status(e.code===11000?409:500).json({message:e.code===11000?'Email already registered':'Registration failed'});}
});
app.post('/login',[body('email').isEmail().normalizeEmail(),body('password').isString()],async(req,res)=>{
 const errors=validationResult(req); if(!errors.isEmpty()) return res.status(400).json({errors:errors.array()});
 const user=await User.findOne({email:req.body.email}); if(!user || !(await bcrypt.compare(req.body.password,user.passwordHash))) return res.status(401).json({message:'Invalid email or password'});
 const token=jwt.sign({sub:user.id,role:user.role},secret,{expiresIn:'2h'});
 res.json({token,user:{id:user.id,name:user.name,email:user.email,role:user.role}});
});
const port=Number(process.env.PORT||4001);
mongoose.connect(process.env.MONGO_URI||'mongodb://localhost:27017/enterprise_platform').then(()=>app.listen(port,()=>console.log(`Auth service on ${port}`))).catch(e=>{console.error(e);process.exit(1)});

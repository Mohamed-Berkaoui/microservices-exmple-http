const express=require('express')
const hpm=require('http-proxy-middleware')
const verifyToken = require('./verifyToken')
const cors=require('cors')

const app=express()

app.use(cors())

app.use('/api/user',hpm.createProxyMiddleware({
    target:"http://localhost:3001",
    changeOrigin:true
}))

app.use('/api/todo',verifyToken,hpm.createProxyMiddleware({
    target:"http://localhost:3002",
    changeOrigin:true,
    on:{
        proxyReq:(proxyReq,req)=>{
            proxyReq.setHeader('user',req.user)
            proxyReq.setHeader('userData',req.userData)
        }
    }
}))

app.listen(3000,function(){
    console.log("api getway running on port 3000")
})
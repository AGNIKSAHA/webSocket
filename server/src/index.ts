import express,{Express}  from "express";
import {WebSocketServer} from "ws";
import {config} from "dotenv";


const app:Express=express();
config();
//define a port
const port = process.env.PORT || 8080;
const server=app.listen(port,()=>console.log(`Server running on port ${port}`));

const wss =new WebSocketServer({server});

wss.on("connection",(ws)=>{
    ws.on("message",(data)=>{
        console.log("data from client %s: ",data);
        ws.send("thanks buddy!");
    })
})
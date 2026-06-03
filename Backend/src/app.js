import express from "express"
import cors from "cors"
import path from "path"
import { fileURLToPath } from "url"
import {dirname} from "path"



const app=express()
const __filename=fileURLToPath(import.meta.url)
const __dirname=dirname(__filename)
app.use(express.static("./public"))

app.get("/api/emp",(req,res)=>{
    const emp=[
  {
    "id": 1,
    "name": "Rizwan",
    "post": "Software Engineer"
  },
  {
    "id": 2,
    "name": "Aman",
    "post": "Frontend Developer"
  },
  {
    "id": 3,
    "name": "Rahul",
    "post": "Backend Developer"
  },
  {
    "id": 4,
    "name": "Priya",
    "post": "HR Manager"
  }
]
res.json(emp)
})

app.get("*name",(req,res)=>{

      res.sendFile(path.join(__dirname,".","../public/index.html")) 
})

export default app
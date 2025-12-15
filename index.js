const express=require('express');
app=express();
app.use(express.json())
require('dotenv').config()
const PORT=process.env.PORT

// this is the first part of the assignment
app.get('/', (req,res) =>{
    console.log("welcome")
    res.send("My Week2 API!")
})
app.listen(PORT,()=>{
    console.log("running...")
})

// the second part of the assignment
app.post("/user", (req,res) =>{
    
    const {name}=req.body
    if (!name){
        return res.status(400).json({error: "Name is required"})
    }
    res.send(`hello ${name}`)
})

// the third part of the assignment
app.get("/user/:id", (req,res) =>{
    id=req.params.id
    res.send(`user ${id} profile`)
})
//custom middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

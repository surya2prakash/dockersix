const express = require("express");

const app = express();

app.use(express.json());


const PORT = 4000 

app.listen(PORT,()=>{
      console.log(`App is listen at ${PORT}`);
});

app.get("/",(req,res)=>{
      res.send(`<div>Hello world.</div>`)
})
import express from 'express';
import dogslist from './dogs.js';

const app=express();
const port=3000;
app.listen(port,()=>{
    console.log(`The server is running on ${port}`);
})

app.get("/", (req, res) => {
    res.json(dogslist);   // send data as JSON
});
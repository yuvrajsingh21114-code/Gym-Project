const {pool}= require('../DB/db');
const express= require('express');
const app = express.Router();

app.get('/articles',async (req,res)=>{
    try{
        const data= await pool.query("select * from articles");
        setTimeout(() => {
            res.send(data.rows);
        }, 2000);
    }catch(err){
        console.log(err);
    }
}
);

app.get('/articles/:id',async (req,res)=>{
    try{
        const {id}=req.params;
        const data= await pool.query("select * from articles where id=$1",[id]);
        setTimeout(() => {
            res.send(data.rows);
        }, 1000);
    }catch(err){
        console.log(err);
    }
}
);

module.exports= app;
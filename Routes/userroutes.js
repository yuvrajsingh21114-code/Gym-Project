const {pool}= require('../DB/db');
const express= require('express');
const app = express.Router();

app.get('/signup',async (req,res)=>{
    try{
        const username=req.query.username;
        const password=req.query.password;
        await pool.query("select * from users where username=$1", [username], async (err, result) => {
            if (err) {
                await pool.query("insert into users(username,password) values($1,$2)", [username, password]);
                console.log(err,"User created successfully");
            }
            else if (result.rows.length > 0) {
                res.status(409).json({ message: 'Username already exists' });
            }
        });
    } catch (error) {
        console.error(error);
    }
});

module.exports= app;
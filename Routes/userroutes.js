const {pool}= require('../DB/db');
const express= require('express');
const app = express.Router();

app.post('/signup',async (req,res)=>{
    try{
        console.log("signup route called");
        const {username,password}=req.body;
        const result=await pool.query("select * from users where username=$1", [username])

        if (result.rows.length === 0) {
            await pool.query("insert into users(username,password) values($1,$2)", [username, password]);
            console.log("User created successfully");
        }
        else if (result.rows.length > 0) {
            res.status(409).json({ message: 'Username already exists' });
        }

        return res.status(201).json({
            message: 'User created successfully'
        });

        
    } catch (error) {
        console.error("Signup error:", error);

        return res.status(500).json({
            message: 'Internal server error'
        });

    }
});

app.post('/login',async (req,res)=>{
    try{
        console.log("login route called");
        const {username,password}=req.body;
        const result=await pool.query("select * from users where username=$1 and password=$2", [username, password]);

        if (result.rows.length > 0) {
            res.status(200).json({ message: 'Login successful' });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

module.exports= app;
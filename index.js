require('dotenv').config();

const express = require('express');
const path = require('path');
const userRoute = require('./routes/user');
const blogRoute = require('./routes/blog');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const { checkForAuthenticationCookie } = require('./middlewares/authentication');
const Blog=require('./models/blog');
const app = express();
const PORT = process.env.PORT ||8000;

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

//connect to database
mongoose.connect(process.env.MONGODB_URL).then(() => {
    console.log("Connected to database");
}).catch((err) => {
    console.log("Error connecting to database", err);
}); 

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie('token'));
app.use(express.static(path.resolve('./public')));

app.get('/', async(req,res)=>{
    const allBlogs= await Blog.find({});
    res.render("Home",{
        user:req.user,
        blogs: allBlogs
    });
});
app.use('/user', userRoute);
app.use('/blog', blogRoute);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

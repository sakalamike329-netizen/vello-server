const express = require('express');
const app = express();
app.use(express.json());

let users = [];
let posts = [];
let messages = [];

app.get('/', (req,res)=> {
  res.send('Vello Server LIVE ✅ - Welcome to Vello!');
});

// REAL REGISTER
app.post('/api/register', (req,res)=>{
  const u = req.body;
  if(users.find(x=>x.email===u.email)){
    return res.json({ok:false, msg:'Email already exists'});
  }
  users.push(u);
  console.log('New user:', u.email);
  res.json({ok:true, user:u});
});

// REAL LOGIN
app.post('/api/login', (req,res)=>{
  const u = users.find(x=>x.email===req.body.email && x.password===req.body.password);
  if(!u) return res.json({ok:false, msg:'Wrong email or password'});
  res.json({ok:true, user:u});
});

// USERS
app.get('/api/users', (req,res)=> res.json(users));

// POSTS - Text, Photo, Video
app.get('/api/posts', (req,res)=> res.json(posts));
app.post('/api/posts', (req,res)=>{
  const p = {...req.body, id: Date.now(), likes: 0, comments: []};
  posts.unshift(p);
  res.json({ok:true, post:p});
});

// LIKE + COMMENT
app.post('/api/like', (req,res)=>{
  let p = posts.find(x=>x.id == req.body.id);
  if(p) p.likes++;
  res.json({ok:true});
});
app.post('/api/comment', (req,res)=>{
  let p = posts.find(x=>x.id == req.body.id);
  if(p) p.comments.push(req.body.text);
  res.json({ok:true});
});

// CHAT
app.get('/api/messages', (req,res)=> res.json(messages));
app.post('/api/messages', (req,res)=>{
  messages.push(req.body);
  res.json({ok:true});
});

// IMPORTANT FOR RENDER - USE THEIR PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Vello LIVE on port ' + PORT));

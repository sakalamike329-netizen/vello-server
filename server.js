const express = require('express');
const app = express();
app.use(express.json());
let users = [];
let posts = [];
app.get('/', (req,res)=> res.send('Vello Server LIVE ✅'));
app.post('/api/register', (req,res)=>{ users.push(req.body); res.json({ok:true}); });
app.post('/api/login', (req,res)=>{
  const u = users.find(x=>x.email===req.body.email && x.password===req.body.password);
  if(!u) return res.json({ok:false});
  res.json({ok:true, user:u});
});
app.get('/api/posts', (req,res)=> res.json(posts));
app.post('/api/posts', (req,res)=>{ posts.unshift(req.body); res.json({ok:true}); });
app.listen(3000, ()=> console.log('Vello LIVE'));

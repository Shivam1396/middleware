let express=require("express");

let app=express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


let savedata=[];
let data=require("./Nodejs/data.json");
app.get("/home",(req,res)=>{
  res.send(data);
});

app.get("/about",(req,res)=>{
  res.send("<h1> hello i am about page </h1>");
});     

app.post("/home/post",(req,res)=>{
  savedata.push(req.body);
  console.log(savedata);
  res.send(req.body);
});

app.get("/home/post",(req,res)=>{
  res.send(savedata);
});

app.listen(8000,()=>{
  console.log("server listen at 8000.");
} );
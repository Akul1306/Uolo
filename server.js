import express from "express";
const app = express();

const users = [{id:1,email:"bob@example.com",name:"Bob",starts:50},
    {id:2,email:"alice@example.com",name:"alice",starts:120},
    {id:3,email:"oz@example.com",name:"Oz",starts:70},
    {id:4,email:"alex@example.com",name:"alex",starts:150},
    {id:5,email:"pro@example.com",name:"Pro",starts:30}
];

// get users by id
// app.get("/users/:id",(req,res) => {
// const id = req.params.id;
// if(id == users.id){
// const user = {
//     name:`${users.name}`,
//     email:`${users.email}`,
//     stars:`${users.stars}`
// }
// res.send(user);
// }

// if(id === req.id){
//     res.send(users);
// }


// })

// post awards to user
// app.post("/users/:id/award",(req,res)=>{

// })

//get all users
app.get("/users",(req,res) => {

const user = {
    user:users
}
res.send(user);
})


app.listen(5000,() =>{
    console.log("server is listening on port 5000");
});
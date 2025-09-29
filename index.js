const express = require("express");
const {Sequelize, DataTypes} =  require("sequelize");
const app = express();
app.use(express.json());


const sequelize = new Sequelize("busbookingwithsequelize","root","Sanoj@500r7",{
    host : "localhost",
    dialect :"mysql"
})


const User = sequelize.define("User",{
    id:{ type: DataTypes.INTEGER , autoIncrement : true, primaryKey :true },
    name :{type : DataTypes.STRING},
    email :{type :DataTypes.STRING, unique: true},
    age  :{type : DataTypes.INTEGER},
});

const Buses = sequelize.define("Buses",{
    busid :{type : DataTypes.INTEGER ,autoIncrement : true,primaryKey :true},
    BusName :{type : DataTypes.STRING},
    BusNumber :{type  : DataTypes.INTEGER},

});

const Booking = sequelize.define("booking",{
    bookingId :{type :DataTypes.INTEGER , autoIncrement : true  ,primaryKey : true},
    BusName :{type :DataTypes.STRING},
    SeatName :{type :DataTypes.INTEGER},

});

const Payment  = sequelize.define("payment",{
    paymentId :{type :DataTypes.INTEGER,unique :true,autoIncrement : true,primaryKey : true},
    CoustemerName : { type :DataTypes.STRING},
    BusName :{type :DataTypes.STRING}
})


async function init(){
    try{
       await sequelize.sync();
        console.log("link sescses with database");
    }
    catch(eror){
console.log("chack sync code");
    }
  
}

init();


app.post("/userAdd",async (req,res)=>{
   try{
     const {name , email , age} = req.body;
    const user = await User.create({name,email,age});
    res.json(user);
   }
   catch(eror){
    res.status(500).json({"message" : eror});
   }


})


app.post("/addbus",async(req,res)=>{
   try{
     const {BusName ,BusNumber} = req.body;
    const user = await Buses.create({BusName,BusNumber})
    res.json(user)
   }
   catch(eror){
    res.status(500).json({message :eror});
   }
});

app.get("/bus",async(req,res)=>{
    try{
        const user = await Buses.findAll();
        res.json(user);
    }
    catch(eror){
        res.status(500).json({message:eror});
    }
})


app.get("/user",async(req,res)=>{
    try{
        const user = await User.findAll();
        res.json(user);
        console.log("seseses");
    }
    catch(eror){
        res.send("wrong when acese user");
    }
})
app.get("/",(req,res)=>{
    res.send("this is home page of busBooking system");

})

app.listen(3000,()=>{
    console.log("run at  http://localhost:3000");
})
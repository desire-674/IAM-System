const router=require("express").Router();
const User=require("../models/User");
const auth=require("../middleware/authMiddleware");


router.get("/",auth,async(req,res)=>{

if(req.user.role!="Admin" && req.user.role!="HR")
return res.status(403).json({msg:"Access Denied"});

const users=await User.find();

res.json(users);

});


router.put("/status/:id",auth,async(req,res)=>{

if(req.user.role!="Admin")
return res.json({msg:"Only Admin Allowed"});

await User.findByIdAndUpdate(req.params.id,{

status:req.body.status

});

res.json({msg:"Status Updated"});

});


router.put("/role/:id",auth,async(req,res)=>{

if(req.user.role!="Admin")
return res.json({msg:"Only Admin Allowed"});

await User.findByIdAndUpdate(req.params.id,{

role:req.body.role

});

res.json({msg:"Role Updated"});

});


router.get("/me",auth,async(req,res)=>{

const user=await User.findById(req.user.id);

res.json(user);

});

router.delete("/:id", auth, async (req, res) => {

if(req.user.role !== "Admin")
return res.status(403).json({msg:"Only Admin Can Delete"});

await User.findByIdAndDelete(req.params.id);

res.json({msg:"Employee Deleted"});

});
module.exports=router;
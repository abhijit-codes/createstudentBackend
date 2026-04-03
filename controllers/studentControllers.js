const User = require ("../models/create_student")


exports.getusers = async(req,res)=>{
    try {
        const users = await User.findAll();
        res.json(users);
    } catch (error) {
        res.status(500).send(error.message);
        
    }
};


exports.getuser=async(req,res)=>{
    try {
        const user = await User.findOne({where:{id:req.params.id}})
        if(!user) return res.status(404).json ({message: "user not found "});
        res.json(user);
    } catch (error) {
        res.status(500).send (error.message);
        
    }
};


exports.createUser = async (req,res)=>{
    try {
        const { name,age,gender,email}=req.body;
        const newuser = await User.create({name,age,email,gender});
        res.json(newuser);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.updateuser = async(req,res)=>{
    try {
        const{name,age,email,gender} = req.body;
        const user= await User.findByPk(req.params.id);
        if(!user) return res.status(404).json({message:"user not found"});
        await user.update({name,age,email,gender});
        res.json(user);
    } catch (error) {
        res.status(500).send(error.message);

    }
};

exports.deleteuser= async(req,res)=>{
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({message:"user not found"});
        await user.destroy();
        res.json({message:"user deleted"});
    } catch (error) {
        res.status(500).send(error.message);
    }
}
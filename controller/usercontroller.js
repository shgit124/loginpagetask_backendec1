const user = require('../models/usermodel')

exports.addsignup=async(req,res)=>{

    const {username,email,password}=req.body

    try{
    const existingUser = await user.findOne({email})

    if(existingUser){
        return res.status(404).json("user already exist")
    }
    else{
        const newUser = new user({
            username,email,password
        })

        await newUser.save()
        return res.status(200).json(newUser)
    }

    }
    catch(err){
console.log(err)
res.status(500).json(err)
    }
}


  exports.signin=async(req,res)=>{

        const {email,password}=req.body

        const existinguser = await user.findOne({email,password})

        if(!existinguser){
            res.status(404).json("user not found")
        }
        else{
            res.status(200).json({
                message:"login succeful",user:{username: existinguser.username,
                email: existinguser.email}
            })
        }
    }
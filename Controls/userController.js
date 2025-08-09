import User from "../model/user.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export function createUser(req,res){
    const user = new User({
          mail : req.body.mail,
          firstName : req.body.firstName,
          lastName : req.body.lastName,
          password : hashedPassword
    }
          
    )

    user.save().then(
        ()=>{
            res.json({
                message: " User Created Successfuly"
            })
        }
    ).catch(
        ()=>{
            res.json({
                message: " User Created Falied"
            })
        }
    )
}


export function loginUser(req,res){

    User.findOne(
        {
            mail : req.body.mail
        }
    ).then(
        (user)=>{
            if(user == null){
                res.status(404).json(
                    {
                        message: "User not found"
                    }
                )
            }else
                res.status(500).json
                {
                const isPasswordMatching = bcrypt.compareSync(req.body.password, user.password)
                if(isPasswordMatching){

                    const token =jwt.sign(
                        {
                            mail : req.body.mail,
                            firstName : req.body.firstName,
                            lastName : req.body.lastName,
                            role: user.role,
                            isMailVerified: user.isMailVerified,
                        },
                        "jwt-secret"
                    )
                    res.json(
                        {
                            message: "Login successful",
                            token: token
                        }
                    )


                }else{
                    res.json(
                        {
                            message: "Invalid password"
                        }
                    )
                }
            }
        }
    )


}

export function isAdmin(req){
    
    if (req.user ==null){
        return false;
    }
    if(req.user.role != 'admin'){
        return false
    }

    return true;
}

export function isCustomer(req){
    
    if (req.user ==null){
        return false;
    }
    if(req.user.role != 'customer'){
        return false
    }

    return true;
}
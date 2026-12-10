import {UserModel} from '../models/User.js'
import bcrypt from 'bcryptjs'

export const signupController = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if(!name || !email || !password){
      return res.status(400).json({
        msg: "These fields are required"
      })
    }

    const existingUser = await UserModel.findOne({email})
    if(existingUser){
      return res.status(400).json({
        msg: "User already exists"
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await UserModel.create({
      name,
      email,
      password: hashedPassword
    })

    return res.status(201).json({
      msg: "User created successfully",
      user
    })
  } catch (error) {
    return res.status(500).json({
      msg: `Error while signup: ${error}`
    })
  }
};

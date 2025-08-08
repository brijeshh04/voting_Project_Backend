
const { jwtAuthMiddleware, generateToken } = require("../Middleware/jwt")
const User = require("../Models/userModel")
const bcrypt = require("bcrypt")

exports.signup = async (req, res) => {
    try {
        const { name, email, aadharcard, password, age, address, mobile,role } = req.body
        const hashpass = await bcrypt.hash(password, 10)
        const user = await User.create({
            name,
            email,
            aadharcard,
            password: hashpass,
            age,
            address,
            mobile,
            role
        })
        if (!user) {
            res.status(400).json({ message: "user not found" })
        } else {
            const token = generateToken(user)
            res.status(201).json({ message: "sign up successfully", user, token })
        }
    } catch (error) {
        res.status(500).json({ message: "error" })
    }
}

exports.login = async (req, res) => {
    try {
        const { aadharcard, password } = req.body

        const user = await User.findOne({ aadharcard })
        if (!user) {
            res.status(400).json({ message: "User not found" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            res.status(400).json({ message: "password is incorrect" })
        }
        const token = generateToken(user)
        res.status(200).json({ message: "login successfully", token })

    } catch (error) {
        res.status(500).json({ message: "error during  login" })
    }

}

// get users profiles 
exports.getProfile = async (req, res) => {
    try {
        const { id } = req.params
        const user = await User.findById(id)
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        res.status(200).json({ message: "Success", user })

    } catch (error) {
        res.status(500).json({ message: "error during  login" })
    }

}
// users update their password of profiles 
exports.updatePass = async (req, res) => {
    try {
        const { id } = req.params
        const { password, newPassword } = req.body
        const user = await User.findById(id)
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }
        const isMatch =await  bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "password is incorrect" })
        }

        const hashpasword = await bcrypt.hash(newPassword, 10)
       user.password = hashpasword
        await user.save()
        res.status(200).json({ message: "Password Updated successfully" })

    } catch (error) {
        res.status(500).json({ message: "error during  login" })
    }

}
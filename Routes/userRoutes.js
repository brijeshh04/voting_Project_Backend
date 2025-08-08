const express = require("express")
const { signup, login, getProfile, updatePass } = require("../Controller/userController")
const { jwtAuthMiddleware } = require("../Middleware/jwt")
const router = express.Router()

router.post("/signup" , signup)
router.post("/login" , login)
router.get("/profile/:id", jwtAuthMiddleware , getProfile)
router.put("/profile/password/:id" , jwtAuthMiddleware, updatePass)
  


// user => eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4NzVjZGYwNjk0Njc1MWU3NzM0ZGEzZCIsImlhdCI6MTc1MjU1MDg5NiwiZXhwIjoxNzUyNjM3Mjk2fQ.wSWoWYPI9M1Et_CcEGxmnAuZ1szJWqGzmdPUd6IKLs8

// admin =>  eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4NzVjZTY4MGUzYjA5M2NiYmViMzlmOCIsImlhdCI6MTc1MjU1MTAxNiwiZXhwIjoxNzUyNjM3NDE2fQ.5C03r37t5amPJMYXUb_YDRrdmpFBx9AxfGnuxEIspuY

module.exports = router;
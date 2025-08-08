const express = require("express");
const { createCandidate, getCandidates, dltCandidates, updateCandidates, votefunction, getVotes } = require("../Controller/candidateController");
const { jwtAuthMiddleware } = require("../Middleware/jwt");
const routercandidate = express.Router()

 
routercandidate.post("/candidate",jwtAuthMiddleware, createCandidate)
routercandidate.get("/candidate",jwtAuthMiddleware, getCandidates)
routercandidate.put("/candidate/:id",jwtAuthMiddleware, updateCandidates)
routercandidate.delete("/candidate/:id",jwtAuthMiddleware, dltCandidates)
// votedetails 
routercandidate.post("/vote/:candidateId",jwtAuthMiddleware, votefunction)
routercandidate.get("/vote/count", getVotes)

// exports all candidate 
module.exports = routercandidate;
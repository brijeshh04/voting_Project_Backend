const Candidates = require("../Models/candidateModel")
const User = require("../Models/userModel")


// check admin or user function 
const checkAdmin = async (userid) => {
    const user = await User.findById(userid);
    return user.role === "admin";
};


// post controller for added candidate or party 
exports.createCandidate = async (req, res) => {
    try {
        const isAdmin = await checkAdmin(req.user.id);
        if (!isAdmin) {
            return res.status(403).json({ message: "Only admin can add candidate" });
        }

        const user = await Candidates.create(req.body)
        res.status(201).json({ message: "Candidate Added Successfully ", user })

    } catch (error) {
        res.status(500).json({ message: "error during  login" })
    }
}
//  get all candidates 
exports.getCandidates = async (req, res) => {
    try {
        const user = await Candidates.find()
        if (!user) {
            res.status(500).json({ message: "There are no candidates" })
        }
        res.status(200).json({ message: "Candidate Fetching Successfully ", user })

    } catch (error) {
        res.status(500).json({ message: "error during  login" })
    }
}
//  delete candidates candidates 
exports.dltCandidates = async (req, res) => {
    try {

        const { id } = req.params
        const user = await Candidates.findByIdAndDelete(id)
        if (!user) {
            res.status(500).json({ message: "There are no candidates" })
        }
        res.status(200).json({ message: "Candidate  delete successfully", user })

    } catch (error) {
        res.status(500).json({ message: "error during  login" })
    }
}
//  update candidates candidates 
exports.updateCandidates = async (req, res) => {
    try {

        const { id } = req.params
        const user = await Candidates.findByIdAndUpdate(id, req.body)
        if (!user) {
            res.status(500).json({ message: "There are no candidates" })
        }
        res.status(200).json({ message: "Candidate  updateed successfully", user })

    } catch (error) {
        res.status(500).json({ message: "error during  login" })
    }
}

// LETS START VOTINGGG 
// VOTES  

exports.votefunction = async (req, res) => {

    const { candidateId } = req.params
    const userId = req.user.id

    const candidate = await Candidates.findById(candidateId)
    if (!candidate) {
        res.status(500).json({ message: " candidates not found" })
    }
    const user = await User.findById(userId)
    if (!user) {
        res.status(500).json({ message: " user not found" })
    }
    if (user.role === "admin") {
        res.status(500).json({ message: " admin can't vote" })
    }
    if (user.idVoted) {
        res.status(500).json({ message: " user voted once" })
    }
    // update candidate 
    candidate.votes.push({ user: userId })
    candidate.voteCounts++
    await candidate.save()

    //  update user 
    user.idVoted = true
    await user.save()

    res.status(200).json({ message: "Vote Added SuccessFully" })
}

// get vote count for their candidate 

exports.getVotes = async (req, res) => {
    try {

        const candidate = await Candidates.find().sort({ voteCounts: "desc" })

        const record = candidate.map((data) => {
            return {
                "party": data.party,
                "vote": data.voteCounts
            }
        })

        res.status(200).json({record})
    } catch (error) {

    }
}
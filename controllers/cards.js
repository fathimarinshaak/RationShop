const RationCard = require("../models/RationCard")

exports.getcard = async (req, res) => {
    try {
        const cards = await RationCard.find()
        return res.render('card/viewcards', { cards })
    } catch (error) {
        console.log(error)
    }
}

exports.addcard = async (req, res) => {
    try {
        return res.render('card/addcard')
    } catch (error) {
        console.log(error)
    }
}

exports.postaddcard = async (req, res) => {
    try {
        const { cardNumber, familyhead, cardType, houseId, income, area, district, state, pincode, members, memberName, age, gender, aadhaar, status, isHead } = req.body
        if (!cardNumber) {
            return res.render('cards');
        }

        await RationCard.create({
            cardNumber,
            familyhead,
            cardType,
            house: {
                houseId: houseId,
                income: income,
                address: {
                    area: area,
                    district: district,
                    state: state,
                    pincode: pincode
                },
                members: members
            }
        });

        return res.redirect('/cards')
    } catch (error) {
        console.log(error)
    }

}


exports.editcard = async (req, res) => {
    try {
        const { cardno } = req.params
        const card = await RationCard.findOne({ cardNumber: cardno })
        return res.render('card/editcard', { card })
    } catch (error) {
        console.log(error)
    }
}

exports.posteditcard = async (req, res) => {
    try {
        const { cardno } = req.params
        const { familyhead, cardNumber, cardType, income, members } = req.body
        await RationCard.updateOne(
            { cardNumber: cardno },
            {
                $set: {
                    familyhead: familyhead,
                    cardType: cardType,
                    "house.income": income,
                    "house.members": members
                }
            })

        return res.redirect('/cards')
    } catch (error) {
        console.log(error)
    }

}

exports.deletecard = async (req, res) => {
    try {
        const {cardNumber} = req.params
        console.log(cardNumber)
       
        await RationCard.deleteOne({
            cardNumber:cardNumber
        })
        return res.redirect('/cards')
    } catch (error) { 
        console.log(error)
    }
}


exports.viewcarddetails = async (req, res) => {
    try {
        const { cardNumber } = req.params
        const card = await RationCard.findOne({ cardNumber: cardNumber })
        return res.render('card/viewsinglecard', { card })
    } catch (error) {
        console.log(error)
    }
}
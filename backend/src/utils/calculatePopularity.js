const userModel = require('../models/User')

async function calculatePopularity(userId) {
    const user = await userModel.findById(userId).populate('friends')
    if (!user) return 0;

    const uniqueFriendsCount = user.friends.length

    let sharedHobbiesCount = 0;

    user.friends.forEach(itmes => {
        itmes.hobbies.forEach(a1 => {
            if (user.hobbies.includes(a1)) sharedHobbiesCount += 1
        })
    })

    const popularityScore = uniqueFriendsCount + (sharedHobbiesCount * 0.5)
    user.popularityScore = popularityScore
    await user.save();

    return popularityScore;
}

module.exports = calculatePopularity;
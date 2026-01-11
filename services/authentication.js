const JWT=require('jsonwebtoken');

const secret="$uperMan@12345678";

function createToken(user){
    const payLoad={
        _id:user._id,
        email:user.email,
        fullName:user.fullName,
        profileImageUrl:user.profileImageUrl,
        role:user.role
    };
    const token=JWT.sign(payLoad,secret);
    return token;
}

function validateToken(token){
    const payload=JWT.verify(token,secret);
    return payload;
}

module.exports={createToken,validateToken};
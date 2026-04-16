import jwt from "jsonwebtoken"

export function signToken(payload, secret, options){
    return jwt.sign(payload, secret, options)
}

export function verifyToken(token, secret= "cdjhasidoeqowsdnjsncmxnciuqiwudhgftdjjd"){
    return jwt.verify(token, secret)
}

export function generateTokens(payload){
    const accessToken = signToken(
        payload,
        "jsdbhcdlsciuiuiuwiuqwiqlaoirbctayqinxm",
        { expiresIn : 240 }
    )
    const refreshToken = signToken(
        payload,
        "cdjhasidoeqowsdnjsncmxnciuqiwudhgftdjjd",
        { expiresIn : "1y"}
    )
    return { accessToken, refreshToken}
}
import { BadRequestException, ConflictException, SYS_MESSAGE, generateTokens } from '../../common/index.js';
import { compare, hash } from '../../common/utils/bcrypt.utils.js';
import { decryption, encryption } from '../../common/utils/encryption.utils.js';
import { checkUserExist, createUser, deleteUser, updateUser } from './user.service.js'


export const signup = async(req, res, next)=>{
    const { email, phoneNumber } = req.body;
    const userExist = await checkUserExist({
        $or : [
            { email : { $eq : email, $exists : true, $ne : null}},
            { phoneNumber : { $eq : phoneNumber, $exists : true, $ne : null }}
        ]
    })
    if (userExist) {
        return res.status(409).json({
            message: SYS_MESSAGE.user.alreadyExist,
            success: false,
        });
    }

    req.body.password = await hash(req.body.password)
    req.body.rePassword = await hash(req.body.rePassword)


    if(req.body.phone){
        req.body.phone = encryption(req.body.phone)
    }

    const userData = await createUser(req.body);

    return res.status(201).json({
        message : SYS_MESSAGE.user.created,
        success : true, 
        data : { userData }
    })
}

export const login = async(req, res, next)=>{
    const { email, password } = req.body;

    const userExist = await checkUserExist({
        email : { $eq : email, $exists : true, $ne : null}
    })
    if (!userExist) throw new BadRequestException(SYS_MESSAGE.user.notFound)

    const match = await compare(password, userExist.password)
    if (!match) throw new BadRequestException(SYS_MESSAGE.user.notFound)

    const { accessToken, refreshToken } = generateTokens({ sub : userExist._id , role : userExist.role})

    return res.status(200).json({message : "login successfully", success : true, data : { accessToken, refreshToken }})
}


export const updateUserController = async (req, res, next) =>{
    const { user } = req;

    if(req.body.email){
        const emailExist = await checkUserExist({
            email : { $eq : req.body.email, $ne : user.email }
        });
        if(emailExist) { return res.status(200).json({
            message: "No changes detected in email",
            success: false,
        })}
    }

    if(req.body.password){
        delete req.body.password
    }

    const result = await updateUser(user._id, req.body)

    return res.status(200).json({
        message: "user updated successfully",
        success: true,
        data: { result }
    })
}


export const deleteUserController =  async (req, res, next) =>{
    const { user } = req;

    await deleteUser(user._id)
    
    return res.status(200).json({
        message : "user deleted successfully",
        success : true
    })
}

export const getUserController = async (req, res, next) =>{
    const { user } = req;

    if(user.phone){
        user.phone = decryption(user.phone)
    }

    user.password = undefined;
    user.__v = undefined;    
    return res.status(200).json({
        message: "done",
        success: true,
        data: { user }
    });
}


import { SYS_MESSAGE, verifyToken } from "../common/index.js";
import { NotFoundException } from "../common/utils/error.utils.js";
import { userRepository } from "../module/user/user.repo.js";

export const isAuthenticated = async (req, res, next) => {
    const { authorization } = req.headers;

    const payload = verifyToken(
        authorization,
        "jsdbhcdlsciuiuiuwiuqwiqlaoirbctayqinxm"
    )

    const user = await userRepository.getOne({ _id : payload.sub })
    if(!user) throw new NotFoundException(SYS_MESSAGE.user.notFound)

    req.user = user;
    next();
}
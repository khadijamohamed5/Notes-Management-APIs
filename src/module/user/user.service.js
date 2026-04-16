import {userRepository} from "./user.repo.js"

export const checkUserExist = async (filter) => {
    return await userRepository.getOne(filter) // {} | null 
}

export const createUser = async(userData)=> {
    const user = await userRepository.create(userData);
    return user;
}

export const updateUser = async (userId, updateData) => {
    const updatedUser = await userRepository.update(
      { _id: userId },
      updateData
    );
    return updatedUser;
};

export const deleteUser = async (userId) => {
    return await userRepository.deleteOneAndReturn({ _id: userId })
}


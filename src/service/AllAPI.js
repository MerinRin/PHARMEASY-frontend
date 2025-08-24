import { commonAPI } from "./commonAPI"

const serverURL = "http://localhost:4000";

//get admin credentials
export const getAdmins = async () => {
  return await commonAPI("GET", `${serverURL}/admins`, "");
};

//get user credentials
export const getUsers = async () => {
  return await commonAPI("GET", `${serverURL}/users`, "");
};

//get all users
export const getAllUsersAPI = async ()=>{
    return await commonAPI("GET", `${serverURL}/users`, "")
}

//add user
export const addUserAPI = async (reqBody)=>{
    return await commonAPI("POST", `${serverURL}/users`, reqBody)
}

//update user
export const updateUserAPI = async (id, reqBody)=>{
    return await commonAPI("PUT", `${serverURL}/users/${id}`, reqBody)
}

//delete user
export const deleteUserAPI = async (id)=>{
    return await commonAPI("DELETE", `${serverURL}/users/${id}`, "")
}


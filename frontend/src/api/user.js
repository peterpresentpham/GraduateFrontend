import { POST } from "../utils/agent"

export const Login = async (username, password) => {
    const res = await POST('login', {
        'username': username,
        'password': password
    })
    return res;
}

export const Register = async (username, password, email) =>{
    const res = await POST('register', {
        'username': username,
        'password': password,
        'email': email
    })
    return res;
}

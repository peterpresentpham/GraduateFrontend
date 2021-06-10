import { GET, POST, PUT } from "../utils/agent"

export const Login = async (username, password) => {
    const res = await POST('login', {
        'username': username,
        'password': password
    })
    return res;
}

export const MicrosoftLogin = async (account) => {
    const res = await POST('microsoft-login', {
        'account': account
    })
    return res;
}

export const SendForgetPasswordCode = async (username) => {
    const res = await PUT(`forget-password/send-code`, { 'username': username }, null);
    return res;
}

export const VerifyForgetPasswordCode = async (username, code) => {
    const res = await PUT(`forget-password/verify-code`, {
        'username': username,
        'code': code
    }, null)
    return res;
}

export const CreateNewPassword = async (username, newPassword) => {
    const res = await PUT(`forget-password/create`, {
        'newPassword': newPassword,
        'username': username
    }, null)
    return res;
}

export const ChangePassword = async (oldPassword, newPassword, auth) => {
    const res = await PUT('change-password', {
        'oldPassword': oldPassword,
        'newPassword': newPassword
    }, auth)
    return res;
}

export const GetUserProfile = async (auth) => {
    const res = await GET('user/profile', auth);
    return res;
}

export const UpdateUserProfile = async (profile, auth) => {
    const res = await PUT('user', profile, auth);
    return res;
}

export const ReAuth = async (auth) => {
    const res = await GET('re-auth', auth);
    return res;
}

export const GetBasicTeacherInformation = async (auth) => {
    const res = await GET('user/teacher/information', auth);
    return res;
}

export const GetBasicStudentInformation = async (auth) => {
    const res = await GET('user/student/information', auth);
    return res;
}

import axios from 'axios'
import { BASE_URL, LANGUAGE } from '../constants/Common'
import { GetItem } from '../Storages/ClientStorage'
import { ConvertStatus } from '../utils'

export const GET = async (url, auth) => {
    try {
        let config = {}
        if (auth !== undefined) config.headers = {
            'Authorization': `Bearer ${auth}`,
            'Language': GetItem(LANGUAGE, 'local')
        }
        config.transformResponse = (data) => {
            return data;
        }
        const res = await axios.get(`${BASE_URL.BACKEND_ROOT_URL}/${url}`, config)
        const realData = JSON.parse(res.data);
        const status = ConvertStatus(realData.status);
        if (status) return {
            'data': realData.data,
            'status': status
        }
        return {
            'data': realData.data.message,
            'status': status
        }
    }
    catch (error) {
        if (error.response) {
            const data = JSON.parse(error.response.data).data.message;
            return {
                'data': data,
                'status': false
            }
        }
        if (error.request) {
            return {
                'data': 'kiểm tra lại kết nối mạng',
                'status': false
            }
        }
        return {
            'data': error.message,
            'status': false
        }
    }
}

export const POST = async (url, data, auth) => {
    try {
        let config = {}
        if (auth !== undefined) config.headers = {
            'Authorization': `Bearer ${auth}`,
            'Language': GetItem(LANGUAGE, 'local')
        }
        config.transformResponse = (data) => {
            return data;
        }
        const res = await axios.post(`${BASE_URL.BACKEND_ROOT_URL}/${url}`, data, config)
        const realData = JSON.parse(res.data);
        const status = ConvertStatus(realData.status);
        if (status) return {
            'data': realData.data,
            'status': status
        }
        return {
            'data': realData.data.message,
            'status': status
        }
    }
    catch (error) {
        if (error.response) {
            const data = JSON.parse(error.response.data).data.message;
            return {
                'data': data,
                'status': false
            }
        }
        if (error.request) {
            return {
                'data': 'kiểm tra lại kết nối mạng',
                'status': false
            }
        }
        return {
            'data': error.message,
            'status': false
        }
    }
}

export const PUT = async (url, data, auth) => {
    try {
        let config = {}
        if (auth !== undefined) config.headers = {
            'Authorization': `Bearer ${auth}`,
            'Language': GetItem(LANGUAGE, 'local')
        }
        config.transformResponse = (data) => {
            return data;
        }
        const res = await axios.put(`${BASE_URL.BACKEND_ROOT_URL}/${url}`, data, config)
        const realData = JSON.parse(res.data);
        const status = ConvertStatus(realData.status);
        if (status) return {
            'data': realData.data,
            'status': status
        }
        return {
            'data': realData.data.message,
            'status': status
        }
    }
    catch (error) {
        if (error.response) {
            const data = JSON.parse(error.response.data).data.message;
            return {
                'data': data,
                'status': false
            }
        }
        if (error.request) {
            return {
                'data': 'kiểm tra lại kết nối mạng',
                'status': false
            }
        }
        return {
            'data': error.message,
            'status': false
        }
    }
}

export const DELETE = async (url, auth) => {
    try {
        let config = {}
        if (auth !== undefined) config.headers = {
            'Authorization': `Bearer ${auth}`,
            'Language': GetItem(LANGUAGE, 'local')
        }
        config.transformResponse = (data) => {
            return data;
        }
        const res = await axios.delete(`${BASE_URL.BACKEND_ROOT_URL}/${url}`, config)
        const realData = JSON.parse(res.data);
        const status = ConvertStatus(realData.status);
        if (status) return {
            'data': realData.data,
            'status': status
        }
        return {
            'data': realData.data.message,
            'status': status
        }
    }
    catch (error) {
        if (error.response) {
            const data = JSON.parse(error.response.data).data.message;
            return {
                'data': data,
                'status': false
            }
        }
        if (error.request) {
            return {
                'data': 'kiểm tra lại kết nối mạng',
                'status': false
            }
        }
        return {
            'data': error.message,
            'status': false
        }
    }
}

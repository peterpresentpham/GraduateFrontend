import axios from 'axios'
import { BACKEND_ROOT_URL, LANGUAGE } from '../constants/Common'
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
        const res = await axios.get(`${BACKEND_ROOT_URL}/${url}`, config)
        const realData = JSON.parse(res.data);
        return {
            'data': realData.data,
            'status': ConvertStatus(realData.status)
        }
    }
    catch (error) {
        const response = error.response;
        if (response) {
            const result = JSON.parse(response);
            return {
                'data': result.data,
                'status': ConvertStatus(result.status)
            }
        }
        return {
            'data': 'network failed',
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
        const res = await axios.post(`${BACKEND_ROOT_URL}/${url}`, data, config)
        const realData = JSON.parse(res.data);
        return {
            'data': realData.data,
            'status': ConvertStatus(realData.status)
        }
    }
    catch (error) {
        const response = error.response;
        if (response) {
            const result = JSON.parse(response);
            return {
                'data': result.data,
                'status': ConvertStatus(result.status)
            }
        }
        return {
            'data': 'network failed',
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
        const res = await axios.put(`${BACKEND_ROOT_URL}/${url}`, data, config)
        const realData = JSON.parse(res.data);
        return {
            'data': realData.data,
            'status': ConvertStatus(realData.status)
        }
    }
    catch (error) {
        const response = error.response;
        if (response) {
            const result = JSON.parse(response);
            return {
                'data': result.data,
                'status': ConvertStatus(result.status)
            }
        }
        return {
            'data': 'network failed',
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
        const res = await axios.delete(`${BACKEND_ROOT_URL}/${url}`, config)
        const realData = JSON.parse(res.data);
        return {
            'data': realData.data,
            'status': ConvertStatus(realData.status)
        }
    }
    catch (error) {
        const response = error.response;
        if (response) {
            const result = JSON.parse(response);
            return {
                'data': result.data,
                'status': ConvertStatus(result.status)
            }
        }
        return {
            'data': 'network failed',
            'status': false
        }
    }
}

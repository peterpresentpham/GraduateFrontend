import axios from 'axios'
import { BACKEND_ROOT_URL } from '../constants/Common'

export const GET = async (url, auth) => {
    try {
        let config = {}
        if (auth !== undefined) config.headers = {
            'Authorization': `Bearer ${auth}`
        }
        config.transformResponse = (data) => {
            return data;
        }
        const res = await axios.get(`${BACKEND_ROOT_URL}/${url}`, config)
        return {
            'data': JSON.parse(res.data).data,
            'status': true
        }
    }
    catch (error) {
        const result = JSON.parse(JSON.stringify(error));
        return {
            'data': result.message,
            'status': false
        }
    }
}

export const POST = async (url, data, auth) => {
    try {
        let config = {}
        if (auth !== undefined) config.headers = {
            'Authorization': `Bearer ${auth}`
        }
        config.transformResponse = (data) => {
            return data;
        }
        const res = await axios.post(`${BACKEND_ROOT_URL}/${url}`, data, config)
        return {
            'data': JSON.parse(res.data).data,
            'status': true
        }
    }
    catch (error) {
        const result = JSON.parse(JSON.stringify(error));
        return {
            'data': result.message,
            'status': false
        }
    }
}

export const PUT = async (url, data, auth) => {
    try {
        let config = {}
        if (auth !== undefined) config.headers = {
            'Authorization': `Bearer ${auth}`
        }
        config.transformResponse = (data) => {
            return data;
        }
        const res = await axios.put(`${BACKEND_ROOT_URL}/${url}`, data, config)
        return {
            'data': JSON.parse(res.data).data,
            'status': true
        }
    }
    catch (error) {
        const result = JSON.parse(JSON.stringify(error));
        return {
            'data': result.message,
            'status': false
        }
    }
}

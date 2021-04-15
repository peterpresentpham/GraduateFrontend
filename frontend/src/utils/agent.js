import axios from 'axios'
import { BACKEND_ROOT_URL, LANGUAGE } from '../constants/Common'
import { GetItem } from '../Storages/ClientStorage'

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
        const realData = JSON.parse(res.data).data;
        return {
            'data': realData.data,
            'status': realData.status
        }
    }
    catch (error) {
        const result = JSON.parse(error.response.data);
        return {
            'data': result.data,
            'status': result.status
        }
    }
}

export const POST = async (url, data, auth) => {
    try{
        let config = {}
        if (auth !== undefined) config.headers = {
            'Authorization': `Bearer ${auth}`,
            'Language': GetItem(LANGUAGE, 'local')
        }
        config.transformResponse = (data) => {
            return data;
        }
        const res = await axios.post(`${BACKEND_ROOT_URL}/${url}`, data, config)
        const realData = JSON.parse(res.data).data;
        console.log(realData);
        return {
            'data': realData.data,
            'status': realData.status
        }
    }
    catch (error) {
        const result = JSON.parse(error.response.data);
        return {
            'data': result.data,
            'status': result.status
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
        const realData = JSON.parse(res.data).data;
        return {
            'data': realData.data,
            'status': realData.status
        }
    }
    catch (error) {
        const result = JSON.parse(error.response.data);
        return {
            'data': result.data,
            'status': result.status
        }
    }
}

import axios from 'axios';
import {  ElNotification } from 'element-plus';
import router from '../router';
import { decrypt, encryption } from './cryptoJs';
import {NextLoading} from './loading'
import { Session } from '/@/utils/storage';

axios.defaults.baseURL = import.meta.env.MODE=="development"?"http://localhost:8998/yunwei":"/yunwei"




// 请求超时时间
axios.defaults.timeout = 100000;

// post请求头
// axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded;charset=UTF-8';
// axios.defaults.headers.post['Content-Type'] = 'application/json;character:utf-8';

axios.interceptors.request.use(

    config => {
        // if(config.url!="/user/code" && config.url!="/worker/findReferrersOrder") NextLoading.start('.main')
        config.headers.Authorization = sessionStorage.getItem('token')
        // 每次发送请求之前判断是否存在token，如果存在，则统一在http请求的header都加上token，不用每次请求都手动添加了
        // 即使本地存在token，也有可能token是过期的，所以在响应拦截器中要对返回状态进行判断
        // const token = store.state.token;
        // token && (config.headers.Authorization = token);
        return config;

    },
    error => {
        // NextLoading.done(500)
        return Promise.resolve(error);
    })

// 响应拦截器
axios.interceptors.response.use(
    response => {
        // NextLoading.done(500)
        return Promise.resolve(response);
    },
    // 服务器状态码不是200的情况    
    error => {
        // NextLoading.done(500)
        console.log(error.response)
        let info = decrypt(error.response.data)
        if (error.response.status == '403') {
            sessionStorage.removeItem('token')
            sessionStorage.removeItem('user')
            router.push('/login')
            
        }
        ElNotification({ message: info.response, type: "error" })
        return Promise.resolve(error.response);
    }
);

export const axiosGet = (url: string, params: Object): Promise<any> => {
    return new Promise((resolve, reject) => {
        return axios({
            url: url,
            method: 'get',
            params: encryption(params)
        }).then(res => {
            resolve(res.data)
        }).catch(err => {
            resolve(err)
        })
    })

}
export const axiosPost = (url: string, params: Object): Promise<any> => {
   
    return new Promise((resolve, reject) => {
       
        return axios({
            url: url,
            method: 'post',
            data: encryption(params)
        }).then(res => {
            let info = decrypt(res.data)
            resolve({ code: res.data.code, msg: res.data.msg, response: info.response })
        }).catch(err => {
            resolve(err)
            
        })
    })
}



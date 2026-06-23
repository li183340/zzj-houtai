import { AES, enc, mode, pad } from 'crypto-js';

export const getSession = (name: string) => {
    let data = sessionStorage.getItem(name)
    if(data){
        let res = AES.decrypt(data, enc.Utf8.parse('nkFriJkG7mnsD5cH'), { mode: mode.ECB, padding: pad.Pkcs7 }).toString(enc.Utf8)
        return JSON.parse(res);
    }else{
        return null
    }
}


export const setSession =  (name: string, data: any) => {
    let params = { data: AES.encrypt(enc.Utf8.parse(JSON.stringify(data)), enc.Utf8.parse('nkFriJkG7mnsD5cH'), { mode: mode.ECB, padding: pad.Pkcs7 }) + '' }
    sessionStorage.setItem(name, params.data)

}

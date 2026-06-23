import {AES,enc,mode,pad} from 'crypto-js';

export const decrypt=(data:any) =>{
    let res = AES.decrypt(data.response, enc.Utf8.parse('NVZt21id6GkuzUwE'), { mode: mode.ECB, padding:pad.Pkcs7 }).toString(enc.Utf8)
    return JSON.parse(res);
}


export const encryption=(requestJson:any) =>{
    let params ={data:AES.encrypt(enc.Utf8.parse(JSON.stringify(requestJson)), enc.Utf8.parse('NVZt21id6GkuzUwE'), { mode: mode.ECB, padding: pad.Pkcs7 })+''} 
 return  params
   
}

import mittBus from './mitt'
let ws: any;
let lockReconnect = false; // 避免重复连接
import { ElNotification } from 'element-plus'
const websocket = {
    Init: function (clientId: any) {
        // const url = `ws://172.16.7.37:8100`; //兴文
        const url = `ws://localhost:8100` //会理人民医院
        // const url = `ws://localhost:8100`;
        if ("WebSocket" in window) {
            ws = new WebSocket(url);

        } else {
            console.log("您的浏览器不支持 WebSocket!");
            return;
        }

        ws.onmessage = function (e: any) {

            console.log("接收消息:" + e.data);
            messageHandle(e.data);
        };

        ws.onclose = function (e: any) {

            // ws.readyState = 3
            reconnect(clientId);
        };

        ws.onopen = function () {
            console.log('连接成功')
            ws.send(JSON.stringify({ event: 'register', clientId: `后台` }))
            // ws['readyState'] = 1
            heartCheck.start()
        };

        ws.onerror = function (e: any) {

            reconnect(clientId);
        };
    },
    Send: function (params: any) {

        const msg = JSON.stringify(params);
        ws.send(msg);
    },
    getWebSocket() {
        return ws;
    },
    getStatus() {
        if (ws.readyState === 0) return "未连接";
        if (ws.readyState === 1) return "已连接";
        if (ws.readyState === 2) return "连接正在关闭";
        if (ws.readyState === 3) return "连接已关闭";
    }
};

export default websocket;

let typeArr = ['refresh_terminal', 'refresh_page', 'refresh_windows', 'close_windows']

function messageHandle(message: string) {
    const msgs = message;
    if (msgs.indexOf('心跳') != -1) return;
    const info = JSON.parse(msgs)
    if (info.response.type == 'status') {
        mittBus.emit('onmessageWs', { msg: info.msg, code: info.code, response: info.response.data })
    } else if (typeArr.includes(info.response.responseType)) {
        ElNotification({ message: info.response.data, type: info.code == 0 ? "success" : "error" })
    } else if (info.response.responseType == 'status') {
        if (info.code == -1) {
            mittBus.emit('onmessageWs', { msg: info.msg, code: -1 })

        }
    }
}

function reconnect(clientId: any) {
    if (lockReconnect) return;
    lockReconnect = true;
    setTimeout(() => {

        websocket.Init(clientId);
        lockReconnect = false;
    }, 2000);
}

const heartCheck = {
    timeout: 1000 * 30,
    timeoutObj: 0,
    serverTimeoutObj: 0,
    start: function () {
        this.timeoutObj && clearTimeout(this.timeoutObj);
        this.serverTimeoutObj && clearTimeout(this.serverTimeoutObj);
        this.timeoutObj = window.setTimeout(() => {
            console.log('心跳检测...');
            ws.send(JSON.stringify({ event: 'heart' }));
            this.serverTimeoutObj = window.setTimeout(() => {
                if (ws.readyState !== 1) {
                    console.log('断，连');
                    reconnect('1');
                }
            }, this.timeout);
        }, this.timeout);
    }
};
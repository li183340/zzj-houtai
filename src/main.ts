import { createApp } from 'vue';
import pinia from '/@/stores/index';
import App from '/@/App.vue';
import router from '/@/router';
import { i18n } from '/@/i18n/index';
import other from '/@/utils/other';
import ElementPlus, { ElMessage, ElMessageBox } from 'element-plus';
import '/@/theme/index.scss';
import VueGridLayout from 'vue-grid-layout';
import {getSession,setSession} from './utils/sessionCrypto'
import Table from './components/table.vue';
import { decrypt,encryption } from './utils/cryptoJs';
import websocket from '/@/utils/socket'

const app = createApp(App);


app.component('Table',Table)

other.elSvg(app);
app.config.globalProperties.$getSession = getSession
app.config.globalProperties.$setSession = setSession
app.config.globalProperties.$decrypt = decrypt
app.config.globalProperties.$encryption = encryption
app.config.globalProperties.$elmessage = ElMessage
app.config.globalProperties.$elmessagebox = ElMessageBox
app.config.globalProperties.$websocket = websocket


app.use(pinia).use(router).use(ElementPlus).use(i18n).use(VueGridLayout).mount('#app');

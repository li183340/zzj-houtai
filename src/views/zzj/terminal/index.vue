<template>
    <div>
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="warning" class="ml10" @click="sendAll('refresh_windows')">
                        重启终端
                    </el-button>
                    <el-button type="warning" class="ml10" @click="sendAll('refresh_terminal')">
                        重启程序
                    </el-button>
                    <el-dropdown class="ml10" split-button type="primary" @click="handleClick" @command="command">
                        {{ commands ? `确认更新${commands}版本` : '选择版本重启更新' }}
                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item v-for="(item, index) in version" :command="item.versions"
                                    :key="index">版本号：{{ item.versions }} {{ item.description }}</el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </div>
                <Table :data="tableData" :column="columns" :selection="true" @selectionChange="selectionChange"
                    :hideDo="true" :pageTotal="1">
                    <template #status="scope">
                        <el-icon color="#67C23A" v-if="scope.row.status == 0">
                            <SuccessFilled />
                        </el-icon>
                        <el-icon color="#E6A23C" v-if="scope.row.status == 1">
                            <WarningFilled />
                        </el-icon>
                        <el-icon color="#F56C6C" v-if="scope.row.status == -1">
                            <CircleCloseFilled />
                        </el-icon>
                    </template>
                    <template #msg="scope">
                        <el-text class="mx-1" :type="scope.row.status == 1 ? 'warning' : 'danger'">{{ scope.row.status
                            == 1 ?
                            scope.row.msg : scope.row.status == -1 ? '程序不在线或网络不通' : '' }}</el-text>
                    </template>
                    <template #operate="scope">
                        <el-button type="primary" @click="detail(scope.row)">详情</el-button>
                    </template>
                </Table>
            </el-card>
        </div>
        <item ref="ItemDrawerRef" @close="close" />
    </div>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    onMounted,
    onUnmounted,
    ref,
} from 'vue';

import { SuccessFilled, WarningFilled, CircleCloseFilled } from '@element-plus/icons-vue'
import { Terminal, Version } from '../../../types/interfaceType';
import { axiosPost } from '../../../utils/request';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';
import mittBus from '/@/utils/mitt'
import item from './components/item.vue'

const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

const { proxy } = getCurrentInstance() as any
//定义变量
let tableData = ref<Terminal[]>([])
let columns = ref<any>([
    {
        label: '状态',
        prop: 'status',
        width: 60
    },
    {
        label:'id',
        prop: 'id',
        width: 80
    },
    {
        label: '终端号',
        prop: 'NO',
        width: 120
    },
    {
        label: 'IP',
        prop: 'IP',
        width: 120
    },
    {
        label: '位置',
        prop: 'address',
        width: 200
    },
    {
        label: '版本',
        prop: 'version',
        width: 100
    },
    {
        label: '故障信息',
        prop: 'msg'
    },
    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 120
    },

])
let ItemDrawerRef = ref()
let version = ref<Version[]>([])
let commands = ref('')
let selectTerminal = ref<Terminal[]>([])
let timer = ref(0)

const detail = async (item: Terminal) => {
    ItemDrawerRef.value.openDialog(item.id)
}

//获取
const get = async () => {
    let info = await axiosPost("/terminal/find", {})
    if (info.code == 0) {
        tableData.value = info.response
        send()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const message = () => {

    mittBus.on('onmessageWs', (e) => {
        if (e.code == 0) {
            tableData.value.forEach(item => {
                if (item.id == e.response?.terminalId) {
                    let msg = JSON.parse(e.response.msg)
                    item.status = e.response.status
                    console.log(msg)
                    item.msg = `${msg.IDCARD_INFO!=null?msg.IDCARD_INFO:''} ${msg.LISRPT_INFO!=null?msg.LISRPT_INFO:''} ${msg.TICPRT_INFO!=null?msg.TICPRT_INFO:''} ${msg.MAGCARD_INFO!=null?msg.MAGCARD_INFO:''} ${msg.LABEL_INFO!=null?msg.LABEL_INFO:''}`
                }

            })
        } else {
            tableData.value.forEach(item => {
                item.status = -1
                item.msg = "程序不在线或网络不通"
            })
        }

    })
}

//获取
const getVersion = async () => {
    let info = await axiosPost("/version/find", {})
    if (info.code == 0) {
        version.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const selectionChange = (items: Terminal[]) => {
    selectTerminal.value = items
}

const send = () => {
    tableData.value.forEach(item => {
        proxy.$websocket.Send({ event: 'message', targetId: item.id, message: { type: 'status' } })
    })
}

const sendAll = (types: string) => {
    if (selectTerminal.value.length) {
        selectTerminal.value.forEach(item => {
            proxy.$websocket.Send({ event: 'message', targetId: item.id, message: { type: types } })
        })
    } else {
        proxy.$notify({ message: "请选择终端", type: "error" })
    }
}


const handleClick = async () => {
    if (selectTerminal.value.length && commands.value) {
        selectTerminal.value.forEach(async item => {
            item.version = commands.value
            const info = await axiosPost('/terminal/update', item);
            if (info.code == 0) {
                proxy.$websocket.Send({ event: 'message', targetId: item.id, message: { type: "refresh_terminal" } });
            } else {
                proxy.$notify({ message: info.response, type: 'error' });
            }
        })


    } else {
        proxy.$notify({ message: "请选择终端和版本", type: "error" })
    }
}

const command = (val: any) => {
    commands.value = val
}

const close = () => {
    get()
}

onMounted(() => {
    message()
    get()
    getVersion()
    timer.value = window.setInterval(() => {
        send()
    }, 60000)
})
onUnmounted(() => {
    mittBus.off('onmessageWs')
    clearInterval(timer.value)
})

</script>
<style scoped lang="scss">
.table-demo-container {
    width: 100%;

    .table-demo-padding {
        padding: 15px;

        .table-demo {
            flex: 1;
            overflow: hidden;
        }
    }
}
</style>
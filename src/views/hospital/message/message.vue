<template>
    <div>
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="success" :icon="FolderAdd" @click="showdrawer = true; drawerTitle = '添加消息'">添加消息</el-button>
                </div>

                <Table :data="tableData" :column="columns">
                    <template #status="scope">
                        <el-switch v-model="scope.row.status" class="ml-2"
                            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" :disabled="true" />
                    </template>
                    <template #operate="scope">
                        <el-button  type="primary"  @click="edit(scope.row)">修改</el-button>
                    </template>
                </Table>

            </el-card>
            <add :messageItem="messageItem" :showdrawer="showdrawer" :title="drawerTitle" @close="close"></add>
        </div>

    </div>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    onMounted,
    ref,
} from 'vue';
import { FolderAdd } from '@element-plus/icons-vue';
import { Message } from '/@/types/interfaceType';
import {
    axiosPost
} from '/@/utils/request';
import add from './components/add.vue'

const { proxy }: any = getCurrentInstance()
let tableData = ref<Message[]>([])
let columns = ref<any>([
    {
        label: "路由",
        prop: 'route',
    },
    {
        label: "提示内容",
        prop: 'text',
    },
    {
        label: '状态',
        prop: "status",
    },
    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 120
    }
])

let showdrawer = ref(false)
let drawerTitle = ref('')
let messageItem = ref<Message>({})

const get = async () => {
    let info = await axiosPost('/message/findAll', {})
    if (info.code == 0) {
        tableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

function edit(item: Message) {
    messageItem.value = item
    showdrawer.value = true
}


function close() {
    showdrawer.value = false
    messageItem.value = {}
    get()
}

onMounted(() => {
    get()
})
</script>
<style scoped></style>
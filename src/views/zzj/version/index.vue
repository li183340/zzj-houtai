<template>
    <div>
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="success" class="ml10" @click="AddDialogRef.openDialog()">
                        <el-icon>
                            <ele-FolderAdd />
                        </el-icon>
                        新增版本
                    </el-button>                    
                </div>

                <Table :data="tableData" :column="columns">
                    <template #operate="scope">
                        <el-button  type="danger" @click="del(scope.row.id)">删除</el-button>
                    </template>
                </Table>
            </el-card>
            <add ref="AddDialogRef" @close="close"></add>

        </div>
    </div>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    onMounted,
    ref,
} from 'vue';


import { Version } from '../../../types/interfaceType';
import { axiosPost } from '../../../utils/request';
import add from './components/add.vue';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';


const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

const { proxy } = getCurrentInstance() as any
//定义变量
let user = ref(proxy.$getSession('user'))
let tableData = ref<Version[]>([])
let columns = ref<any>([
    {
        label: '创建时间',
        prop: 'create_time'
    },
    {
        label: '版本号',
        prop: 'versions'
    },
    {
        label: '文件名',
        prop: 'filename'
    },
    {
        label: '描述',
        prop: 'description'
    },
    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 120
    },

])
let AddDialogRef = ref()
let ConfigDialogRef = ref()

//删除
const del = async (id: number) => {
    let params = { id: id, nickName: user.value.nickName }
    let info = await axiosPost("/version/remove", params)
    if (info.code == 0) {
        get()
        proxy.$notify({ message: info.response, type: "success" })
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

//获取
const get = async () => {
    let info = await axiosPost("/version/find", {})
    if (info.code == 0) {
        tableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const close = () => {
    get()
}

onMounted(() => {
    get()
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
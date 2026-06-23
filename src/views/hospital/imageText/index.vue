<template>
    <div >
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="success" :icon="FolderAdd" @click="AddDialogRef.openDialog({},'添加')">添加</el-button>
                </div>

                <Table :data="tableData" :column="columns">
                   
                    <template #operate="scope">
                        <el-button type="warning" @click="AddDialogRef.openDialog(scope.row,'添加')">修改</el-button>
                        <el-button type="danger" @click="del(scope.row.id)">删除</el-button>
                    </template>
                </Table>
            </el-card>
            <Add ref="AddDialogRef"></Add>
        </div>

    </div>
</template>
<script setup lang="ts">
import {
    defineAsyncComponent,
    getCurrentInstance,
    onMounted,
    ref,
} from 'vue';



import { FolderAdd } from '@element-plus/icons-vue';

import { Imgandtext } from '/@/types/interfaceType';

import { axiosPost } from '/@/utils/request';
import Add from './components/add.vue'


const { proxy }: any = getCurrentInstance()

let tableData = ref<Imgandtext[]>([])
let columns = ref<any>([
    {
        label: "标题",
        prop: 'title',
    },
    {
        label: "创建时间",
        prop: 'create_time',
        width: 120
    },
   
    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 200
    },
])

const AddDialogRef = ref()



const del = async (id:number)=>{
    const info = await axiosPost("/imgandtext/remove",{id:id})
    if(info.code==0){
        proxy.$notify({ message: info.response, type: "success" })
        get()
    }else{
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const get = async () => {
    let info = await axiosPost('/imgandtext/find', {})
    console.log(info)
    if (info.code == 0) {
        tableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}





onMounted(() => {
    get()
})
</script>
<style scoped>


</style>
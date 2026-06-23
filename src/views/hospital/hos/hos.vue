<template>
    <div class="system-menu-container layout-pd">
        <el-card shadow="hover">
            <Editor v-model:get-html="hospital.introduction" :disable="false" :imgUrl="'/upload/file'" uploadIdName="hosdes" dirName="医院介绍" height="600px"/>
            <div class="system-menu-search">
                <el-button  type="primary" @click="sure" :icon="Edit">修改</el-button>
            </div>
        </el-card>
    </div>
</template>
<script setup lang="ts">
import {
    defineAsyncComponent,
    getCurrentInstance,
    onMounted,
    ref,
} from 'vue';

import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';


import { Edit } from '@element-plus/icons-vue';

import { Hospital } from '/@/types/interfaceType'

import { axiosPost } from '/@/utils/request';


const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

const { proxy }: any = getCurrentInstance()
const Editor = defineAsyncComponent(() => import('/@/components/editor/index.vue'));
const token = sessionStorage.getItem('token')

let hospital = ref<Hospital>({})


function sure() {
    proxy.$elmessagebox.confirm(
        '是否要修改',
        '警告',
        {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }
    ).then(() => {
        edit()
    })
}


const edit = async () => {
    let info = await axiosPost('/hosdes/update', hospital.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        gethospitalDescription()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const gethospitalDescription = async () => {
    let info = await axiosPost('/hosdes/find', {})
    console.log(info)
    if (info.code == 0) {
        hospital.value = info.response || {}
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}






onMounted(() => {
    gethospitalDescription()
})
</script>
<style scoped>
.system-menu-search{
    margin-top: 15px;
    width: 100%;
    text-align: right;
}
.avatar-uploader .el-upload {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
    border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 316px;
    height: 178px;
    text-align: center;
}

.avatar {
    width: 316px;
    height: 178px;
}
</style>
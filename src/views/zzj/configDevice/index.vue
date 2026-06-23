<template>
    <div>
        <div class="table-demo-container layout-pd">

            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="success" class="ml10" @click="DialogDeviceRef.openDialog('添加', {})">
                        <el-icon>
                            <ele-FolderAdd />
                        </el-icon>
                        添加设备
                    </el-button>

                </div>
                <Table :data="DeviceTableData" :column="DeviceColumns" >
                    <template #operate="scope">
                        <el-button type="warning" @click="DialogDeviceRef.openDialog('编辑', scope.row)">编辑</el-button>
                        <el-button type="danger" @click="delDevice(scope.row)">删除</el-button>
                    </template>
                </Table>
            </el-card>

            <add ref="DialogDeviceRef" @close="close" />
        </div>
    </div>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    onMounted,
    ref,
} from 'vue';


import add from './components/add.vue'
import {
   
    Device
} from '/@/types/interfaceType';
import { axiosPost } from '/@/utils/request';
import { useThemeConfig } from '/@/stores/themeConfig';



const { proxy } = getCurrentInstance() as any


let DeviceTableData = ref<Device[]>([])
let DeviceColumns = ref<any>([
    {
        label: "终端型号",
        prop: "model"
    },
    {
        label: "名称",
        prop: 'name',
    },

    {
        label: "名称值",
        prop: 'value',
    },
    {
        label: "端口/串口",
        prop: 'portcom',
    },

    {
        label: "波特率",
        prop: 'baud',
    },
    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 160
    },
])

let DialogDeviceRef = ref()


const getDevice = async () => {
    let info = await axiosPost("/device/find", {})
    if (info.code == 0) {
        DeviceTableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}
const delDevice = async (item: Device) => {
    let info = await axiosPost("/device/remove", { id: item.id })
    if (info.code == 0) {
        getDevice()
        proxy.$notify({ message: info.response, type: "success" })
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}



const close = (type: string) => {
         getDevice(); 
}

onMounted(() => {
    getDevice()
})

</script>

<style scoped lang="scss">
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
    width: 160px;
    height: 160px;
    text-align: center;
}

.avatar {
    width: 160px;
    height: 160px;
}

.demo-image__error .image-slot {
    font-size: 30px;
}

.demo-image__error .image-slot .el-icon {
    font-size: 30px;
}

.demo-image__error .el-image {
    width: 100%;
    height: 200px;
}
</style>

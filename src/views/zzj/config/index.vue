<template>
    <div>
        <div class="table-demo-container layout-pd">
                    <el-card shadow="hover">
                        <div class="system-menu-search mb15">
                            <el-button type="success" class="ml10" @click="DialogConfigRef.openDialog('添加', {})">
                                <el-icon>
                                    <ele-FolderAdd />
                                </el-icon>
                                添加配置
                            </el-button>
                        </div>
                        <Table :data="configTableData" :column="configColumns">
                            <template #operate="scope">
                                <el-button type="warning"
                                    @click="DialogConfigRef.openDialog('编辑', scope.row)">编辑</el-button>
                                <el-button type="danger" @click="delConfig(scope.row)">删除</el-button>
                            </template>
                        </Table>
                    </el-card>
                
           
            <add ref="DialogConfigRef" @close="close" />
        </div>
    </div>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    onMounted,
    ref,
    reactive,
    defineAsyncComponent
} from 'vue';
import { Edit, Delete } from '@element-plus/icons-vue'

import { storeToRefs } from 'pinia';

import add from './components/add.vue'
import {
    Config
} from '/@/types/interfaceType';
import { axiosPost } from '/@/utils/request';
import { useThemeConfig } from '/@/stores/themeConfig';
import { TabsPaneContext } from 'element-plus';


const storesThemeConfig = useThemeConfig();
const { themeConfig } = storeToRefs(storesThemeConfig);

const { proxy } = getCurrentInstance() as any

let activeName = ref('1')

let configTableData = ref<Config[]>([])
let configColumns = ref<any>([
    {
        label: "配置名称",
        prop: 'name',
    },
    {
        label: "配置代码",
        prop: 'code',
    },
    {
        label: "配置值",
        prop: 'value',
    },
    {
        label: "排序",
        prop: 'sort',
    },

    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 160
    },
])


let DialogConfigRef = ref()



const getConfig = async () => {
    let info = await axiosPost('/config/find', {})
    console.log(info)
    if (info.code == 0) {
        configTableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const delConfig = async (item: Config) => {
    let info = await axiosPost('/config/remove', item)
    if (info.code == 0) {
        getConfig()
        proxy.$notify({ message: info.response, type: "success" })
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}




const close = (type: string) => {
         getConfig(); 
}

onMounted(() => {
    getConfig()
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

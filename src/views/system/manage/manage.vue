<template>
    <div>
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="success" class="ml10" @click="manageAddDialogRef.openDialog()">
                        <el-icon>
                            <ele-FolderAdd />
                        </el-icon>
                        新增管理员
                    </el-button>
                </div>

                <Table :data="tableData" :column="columns">
                    <template #operate="scope">
                        <el-button  type="danger" @click="del(scope.row.id)">删除</el-button>
                    </template>
                </Table>
            </el-card>
            <add ref="manageAddDialogRef" @close="close"></add>
        </div>
    </div>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    onMounted,
    ref,
} from 'vue';


import { Manage } from '../../../types/interfaceType';
import { axiosPost } from '../../../utils/request';
import add from './components/add.vue';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';


const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

const { proxy } = getCurrentInstance() as any
//定义变量
let user = ref(proxy.$getSession('user'))
let tableData = ref<Manage[]>([])
let columns = ref<any>([
    {
        label: "昵称",
        prop: 'nickName',
    },
    {
        label: "账号",
        prop: 'userName',
    },
    {
        label: "部门",
        prop: 'department',
    },

    {
        label: "电话",
        prop: 'phone',
    },
    {
        label: "权限角色",
        prop: 'authName',
    },
    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 120
    },

])
let manageAddDialogRef = ref()


//删除
const del = async (id: number) => {
    let params = { id: id, nickName: user.value.nickName }
    let info = await axiosPost("/user/remove", params)
    if (info.code == 0) {
        get()
        proxy.$notify({ message: info.response, type: "success" })
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

//获取用户
const get = async () => {
    let info = await axiosPost("/user/findAll", { level: user.value.level })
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
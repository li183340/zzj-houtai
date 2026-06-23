<template>
    <div>
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                 <div class="system-menu-search mb15">
                    <el-button type="success" class="ml10" @click="edit({})">
                        <el-icon>
                            <ele-FolderAdd />
                        </el-icon>
                        添加医生
                    </el-button>
                   
                </div>
                <div class="system-menu-search mb10">
                    <el-input v-model="inputSearch" :placeholder="selectSearch" style="width: 320px;">
                        <template #prepend>
                            <el-select v-model="selectSearch" placeholder="搜索条件" style="width: 100px;">
                                <el-option label="医生名字" value="doctorName" />
                            </el-select>
                        </template>
                        <template #append>
                            <el-button :icon="Search" @click="getdoc" />
                        </template>
                    </el-input>
                    <el-select v-model="params.deptCode" placeholder="科室" class="ml15" style="width: 320px;">
                        <el-option v-for="(item, index) in deptlist" :key="index" :value="item.deptCode"
                            :label="item.deptName" />
                    </el-select>
                </div>

                <Table :data="tableData" :column="columns">
                    <template #operate="scope">
                        <el-button type="warning" @click="edit(scope.row)">详情</el-button>
                        <el-button type="danger" @click="del(scope.row.id)">删除</el-button>
                    </template>
                </Table>
            </el-card>

        </div>
        <Add :deptList="deptlist" :doctorItem="doctorItem" :showdrawer="showdrawer" :title="drawerTitle" @close="close" />

    </div>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    onMounted,
    ref,
} from 'vue';
import { Dept, Doctor } from '/@/types/interfaceType';
import {
    Search,
    Promotion
} from '@element-plus/icons-vue';

import {
    axiosPost
} from '/@/utils/request';
import Add from './components/add.vue'
//定义常量
const { proxy } = getCurrentInstance() as any

//定义变量
let doctorItem = ref<Doctor>({})
let deptlist = ref<Dept[]>([])
let tableData = ref<Doctor[]>([])
let showdrawer = ref(false)
let drawerTitle = ref('')
let columns = ref<any>([
    {
        label: "医生名称",
        prop: 'doctorName',
    },
    {
        label: "医生职称",
        prop: 'title',
    },
    {
        label: "科室",
        prop: 'deptName',
    },
    {
        label: "收藏次数",
        prop: 'collect',
    },
    {
        label: "点赞次数",
        prop: 'like',
    },
    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 200
    },

])

let selectSearch = ref('')
let inputSearch = ref('')
let params = ref<any>({
    deptCode: ''
})

const edit = (item:Doctor)=>{
    doctorItem.value = item
    showdrawer.value = true
}


//删除医生
const del = async (id: number) => {
    let info = await axiosPost('/doctor/del', { id: id })
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        getdoc()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }

}




//获取医生
const getdoc = async () => {
    if (selectSearch.value) {
        params.value[selectSearch.value] = inputSearch.value
    }
    let info = await axiosPost("/doctor/findAll", {})
    if (info.code == 0) {
        tableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }

}

//获取科室
const getks = async () => {
    let info = await axiosPost('/deptclass/findAllDept', {})
    if (info.code == 0) {
        deptlist.value = info.response
        getdoc()
    } else {
        proxy.$elmessage({ message: info.response, type: 'error' })
    }
}

//点击选择科室

const close = ()=> {
    showdrawer.value = false
    drawerTitle.value = ''
    getdoc()
}






onMounted(() => {
    getks()
})
</script>
<style scoped>
.header {
    display: flex;
    margin: 30px 0;
}

.search {
    display: flex;
    width: 30%;
    margin: 0 auto;
}

.top-btn {
    text-align: right
}

.wrap {
    display: flex;
    margin: 20px;
}

.left {
    width: 250px;
    position: relative;
    max-height: 70vh;
    overflow-y: hidden;
}

.left-item {
    height: 80%;
    overflow: auto;
}


.right {
    flex: 1;
    margin: 0 10px;
}
</style>
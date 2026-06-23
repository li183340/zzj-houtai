<template>
    <div>
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="primary" :icon="Promotion" @click="gethisDept">更新获取HIS科室</el-button>
                   
                    <el-button type="success" class="ml10" @click="showdrawer = true">
                        <el-icon>
                            <ele-FolderAdd />
                        </el-icon>
                        分类管理
                    </el-button>
                    <el-tree-select v-model="deptclassId" :data="[{ className: '全部', id: 0 }, ...deptClassList]" class="ml10"
                        style="max-width: 180px" @change="getDept" placeholder="分类查询" :render-after-expand="false"
                        node-key="id" :props="{ label: 'className' }" />
                </div>
                <div class="system-menu-search mb15">
                    <el-segmented v-model="campusId" :options="options" block @change="change" />
                </div>
                <Table :data="tableData" :column="columns">
                    <template #classId="scope">
                        <el-tree-select v-model="scope.row.classId" :data="deptClassList" class="ml10"
                            placeholder="分类名称" :render-after-expand="false" node-key="id"
                            :props="{ label: 'className' }" :disabled="true" />
                    </template>
                    <template #status="scope">
                        <el-switch v-model="scope.row.status" class="ml-2"
                            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" :disabled="true" />
                    </template>

                    <template #operate="scope">
                        <el-button type="warning" @click="editDept(scope.row)">修改</el-button>
                        <el-button type="danger" @click="delDept(scope.row)">删除</el-button>
                    </template>
                </Table>

            </el-card>
            <add :showdrawer="showdrawer" @close="close"></add>
            <updatedept :showdrawer="showdrawerDes"
                :deptClassList="deptClassList.filter(item => item.campusId == deptItem.campusId)" :deptItem="deptItem"
                @closeDept="closeDept">
            </updatedept>
        </div>
    </div>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    onMounted,
    ref,
} from 'vue';


import {
    Edit,
    Promotion,
} from '@element-plus/icons-vue';
import { axiosPost } from '/@/utils/request';
import { DeptClass, Dept } from '/@/types/interfaceType';
import add from './components/add.vue';
import updatedept from './components/updatedetp.vue'
const { proxy }: any = getCurrentInstance()
let deptClassList = ref<DeptClass[]>([])
let tableData = ref<Dept[]>([])
let columns = ref<any>([
    {
        label: "科室名称",
        prop: 'deptName',
    },
    {
        label: '分类',
        prop: "classId",
    },
    {
        label: '是否启用',
        prop: "status",
        width: 120
    },

    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 200
    },

])
let showdrawer = ref(false)
let showdrawerDes = ref(false)
let showdrawerCampus = ref(false)
let deptItem = ref<Dept>({})
let options = ref<any>([])
let campusId = ref<number | null>(null)
let deptclassId = ref(null)

const getClass = async () => {
    let info = await axiosPost('/deptclass/findAll', {})
    if (info.code == 0) {
        deptClassList.value = info.response
        await getDept()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const getDept = async () => {
    let info = await axiosPost('/deptclass/findAllDept', { campusId: campusId.value, classId: deptclassId.value })
    if (info.code == 0) {
        tableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}


const gethisDept = async () => {
    let info = await axiosPost('/deptclass/getHisDept', { campusId: campusId.value })
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        getDept()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}



const getCampus = async () => {
    let info = await axiosPost('/campus/find', {})
    if (info.code == 0) {
        let list = info.response
        if (list.length) {
            options.value = list.map((item: any) => {
                return { label: item.hosp_name, value: item.id }
            })
            campusId.value = options.value[0].value

        }
        getClass()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const change = async (val: number) => {
    campusId.value = val
    getDept()
}


function editDept(item: Dept) {
    showdrawerDes.value = true

    deptItem.value = item
}

const delDept = async (item: Dept) => {
    let info = await axiosPost('/deptclass/delDept', { id: item.id })
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        getClass()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

function close() {
    showdrawer.value = false
    showdrawerCampus.value = false
    getCampus()
}

function closeDept() {
    showdrawerDes.value = false
    deptItem.value = {}
}

onMounted(() => {

    getCampus()
})
</script>

<style scoped>
.top-btn {
    margin: 20px 0;
    text-align: right
}

.wrap {
    display: flex;
    margin: 20px;
}

.left {
    width: 200px;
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
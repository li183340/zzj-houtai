<template>
    <el-dialog @close="close" v-model="showdrawer" title="科室分类管理" :width="themeConfig.dialogWidth"
        :append-to-body="true">
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="success" class="ml10" @click="show = true; drawerTitle = '添加分类'">
                        <el-icon>
                            <ele-FolderAdd />
                        </el-icon>
                        添加分类
                    </el-button>
                </div>

                <Table :data="tableData" :column="columns" :rowKey="'id'" :lazy="true">
                    <template #hosp_id="scope">
                        <el-tag  :type="scope.row.hosp_id%2!=0?'success':'primary'" >{{ campus.find(item=>scope.row.campusId==item.id)?.hosp_name }}</el-tag>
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
        </div>
        <el-dialog @close="closeAdd" v-model="show" :title="drawerTitle" :width="themeConfig.dialogWidth"
            :append-to-body="true">
            <el-form :model="deptClass" label-width="auto">
                <el-row :gutter="25">
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="上级分类" >
                            <el-tree-select v-model="deptClass.parent" :data="tableData" check-strictly
                                    :render-after-expand="false" node-key="id" :props="{ label: 'className' }" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                        <el-form-item label="分类名称" :rules="[{ required: true, message: '必填' }]">
                            <el-input v-model="deptClass.className" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                        <el-form-item label="院区选择" >
                            <el-select v-model="deptClass.campusId" placeholder="院区选择" >
                                <el-option v-for="(item, index) in campus" :key="index" :value="item.id"
                                    :label="item.hosp_name" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                        <el-form-item label="排序(大到小)" :rules="[{ required: true, message: '必填' }]">
                            <el-input-number v-model="deptClass.sort" controls-position="right" size="large" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                        <el-form-item label="是否启用" :rules="[{ required: true, message: '必填' }]">
                            <el-switch v-model="deptClass.status" />
                        </el-form-item>
                    </el-col>

                </el-row>
            </el-form>
            <template #footer>
                <span class="dialog-footer">
                    <el-button type="primary" @click="edit" v-if="deptClass.id">确认</el-button>
                    <el-button type="primary" @click="add" v-else>添加</el-button>
                </span>
            </template>
        </el-dialog>

    </el-dialog>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    ref,
    watchEffect,
    onMounted
} from 'vue';


import { Edit } from '@element-plus/icons-vue';

import { Dept, DeptClass, Campus } from '/@/types/interfaceType';
import {
    axiosPost
} from '/@/utils/request';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';


const { proxy } = getCurrentInstance() as any
const props = defineProps(["showdrawer"])
const emit = defineEmits(['close'])
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

let deptClass = ref<DeptClass>({})
let showdrawer = ref(false)
let show = ref(false)
let drawerTitle = ref("")
let tableData = ref<DeptClass[]>([])
let columns = ref<any>([
    {
        label: "分类名称",
        prop: 'className',
    },
    {
        label: "院区",
        prop: 'campusId',
    },
    {
        label: '排序',
        prop: "sort",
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
let campus = ref<Campus[]>([])




const getClass = async () => {
    let info = await axiosPost('/deptclass/findAll', {})
    if (info.code == 0) {
        tableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const delDept = async (item: Dept) => {
    let info = await axiosPost('/deptclass/delClass', { id: item.id })
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        getClass()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}


function editDept(item: DeptClass) {
    deptClass.value = item
    show.value = true
    drawerTitle.value = '修改分类'
}

const add = async () => {
    deptClass.value.status = deptClass.value.status ? deptClass.value.status : false
    let info = await axiosPost('/deptclass/create', deptClass.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        closeAdd()
        getClass()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const edit = async () => {
    let info = await axiosPost('/deptclass/update', deptClass.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        closeAdd()
        getClass()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const getHos = async () => {
    let info = await axiosPost('/campus/find', {})
    if (info.code == 0) {
        campus.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}


const closeAdd = () => {
    deptClass.value = {}
    show.value = false
}

function close() {
    emit('close')
}

onMounted(() => {
    getClass()
    getHos()
})
watchEffect(() => {
    showdrawer.value = props.showdrawer
})

</script>
<style scoped></style>
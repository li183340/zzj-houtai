<template>
    <div>
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="success" :icon="FolderAdd" @click="showdrawer = true">添加问题</el-button>
                    <el-button type="primary" :icon="View" @click="showdrawerAnswer = true;">答题汇总</el-button>

                </div>

                <Table :data="tableData" :column="columns">
                    <template #type="scope">
                        <el-tag type="primary" v-if="scope.row.type == 0">选择题</el-tag>
                        <el-tag type="success" v-else>问答题</el-tag>
                    </template>
                    <template #Multiple="scope">
                        <el-tag type="primary" v-if="scope.row.Multiple == 0">单选</el-tag>
                        <el-tag type="success" v-else>多选</el-tag>
                    </template>
                    <template #operate="scope">
                        <el-button type="primary" @click="del(scope.row)">删除</el-button>
                    </template>
                </Table>
            </el-card>
            <Add :questionItem="questionItem" :showdrawer="showdrawer" @close="close"></Add>
            <Answer :showdrawerAnswer="showdrawerAnswer" @close="close"></Answer>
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
    FolderAdd,
    View,
} from '@element-plus/icons-vue';

import { Question } from '/@/types/interfaceType';
import {
    axiosPost
} from '/@/utils/request';
import Answer from './components/answer.vue';
import Add from './components/add.vue'

const { proxy }: any = getCurrentInstance()

let tableData = ref<Question[]>([])
let columns = ref<any>([
    {
        label: "序号",
        prop: 'serial',
        width: 120
    },
    {
        label: "类型",
        prop: 'type',
        width: 120
    },
    {
        label: '选择类型',
        prop: "Multiple",
        width: 120
    },
    {
        label: '问题',
        prop: "problem",
        
    },
    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 120
    },
])

let showdrawer = ref(false)
let showdrawerAnswer = ref(false)
let questionItem = ref({})



const get = async () => {
    let info = await axiosPost('/question/findAllQuestion', {})
    console.log(info)
    if (info.code == 0) {
        tableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}


const del = async (item: Question) => {
    let info = await axiosPost('/question/delQuestion', { id: item.id })
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        get()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

function close() {
    showdrawer.value = false
    showdrawerAnswer.value = false
    questionItem.value = {}
    get()
}


onMounted(() => {
    get()
})
</script>

<style scoped>
.header {
    margin: 10px 0;
}
</style>
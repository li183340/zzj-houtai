<template>
    <div>
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="success" @click="openAdd">
                        <el-icon><ele-FolderAdd /></el-icon>
                        添加院区
                    </el-button>
                </div>
                <Table :data="tableData" :column="columns">
                    <template #img="scope">
                        <el-image
                            v-if="scope.row.img"
                            style="width: 100px; height: 50px"
                            :preview-teleported="true"
                            :src="themeConfig.fileUrl + scope.row.img"
                            :preview-src-list="[themeConfig.fileUrl + scope.row.img]"
                            fit="cover"
                        />
                        <span v-else class="text-gray-400">暂无图片</span>
                    </template>
                    <template #status="scope">
                        <el-switch
                            v-model="scope.row.status"
                            class="ml-2"
                            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
                            disabled
                        />
                    </template>
                    <template #operate="scope">
                        <el-button type="warning" @click="edit(scope.row)">修改</el-button>
                        <el-button type="danger" @click="del(scope.row)">删除</el-button>
                    </template>
                </Table>
            </el-card>
        </div>
        <Add
            :showdrawer="showdrawer"
            :campusItem="campusItem"
            :title="drawerTitle"
            @close="close"
        />
    </div>
</template>

<script setup lang="ts">
import { getCurrentInstance, onMounted, ref } from 'vue'
import { axiosPost } from '/@/utils/request'
import { Campus } from '/@/types/interfaceType'
import { storeToRefs } from 'pinia'
import { useThemeConfig } from '/@/stores/themeConfig'
import Add from './components/add.vue'

const { proxy } = getCurrentInstance() as any
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

const tableData = ref<Campus[]>([])
const showdrawer = ref(false)
const drawerTitle = ref('')
const campusItem = ref<Campus>({})

const columns = ref<any>([
    { label: '展示图', prop: 'img', width: 120 },
    { label: '院区名称', prop: 'hosp_name' },
    { label: '院区编码', prop: 'hosp_id' },
    { label: '院区地址', prop: 'hosp_address' },
    { label: '院区电话', prop: 'hosp_tel' },
    { label: '状态', prop: 'status', width: 100 },
    { label: '操作', prop: 'operate', fixed: 'right', width: 200 },
])

const getList = async () => {
    const info = await axiosPost('/campus/find', {})
    if (info.code == 0) {
        tableData.value = info.response ?? []
    } else {
        proxy.$notify({ message: info.response ?? '获取失败', type: 'error' })
    }
}

const openAdd = () => {
    campusItem.value = {}
    drawerTitle.value = '添加院区'
    showdrawer.value = true
}

const edit = (row: Campus) => {
    campusItem.value = { ...row }
    drawerTitle.value = '修改院区'
    showdrawer.value = true
}

const del = async (row: Campus) => {
    const info = await axiosPost('/campus/remove', { id: row.id })
    if (info.code == 0) {
        proxy.$notify({ message: info.response ?? '操作成功', type: 'success' })
        getList()
    } else {
        proxy.$notify({ message: info.response ?? '删除失败', type: 'error' })
    }
}

const close = () => {
    showdrawer.value = false
    campusItem.value = {}
    getList()
}

onMounted(() => {
    getList()
})
</script>

<style scoped>
.text-gray-400 {
    color: #9ca3af;
    font-size: 12px;
}
</style>

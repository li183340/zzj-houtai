<template>
    <div>
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-segmented v-if="hasCampus" v-model="campusId" :options="options" block @change="change" />
                    <el-radio-group v-model="gender" :class="hasCampus ? 'ml15' : ''" @change="onGenderChange">
                        <el-radio-button label="male">男</el-radio-button>
                        <el-radio-button label="female">女</el-radio-button>
                        <el-radio-button label="common">通用</el-radio-button>
                    </el-radio-group>
                </div>
                <div class="guidance-layout">
                    <div class="guidance-body-map">
                        <BodyMap
                            :selected-part-key="selectedPartKey"
                            :existing-part-keys="tableData.map((r) => r.partKey)"
                            @select="onBodyPartSelect"
                        />
                    </div>
                    <div class="guidance-table-wrap">
                        <div class="system-menu-search mb15">
                            <el-button type="success" :icon="FolderAdd" @click="openAdd()">添加部位</el-button>
                        </div>
                        <Table :data="tableData" :column="columns">
                            <template #depts="scope">
                                <el-tag v-for="d in (scope.row.depts || []).slice(0, 3)" :key="d.id" size="small" class="mr5">
                                    {{ d.deptName }}
                                </el-tag>
                                <span v-if="(scope.row.depts || []).length > 3">等{{ scope.row.depts.length }}个</span>
                            </template>
                            <template #operate="scope">
                                <el-button type="warning" size="small" @click="openAdd(scope.row)">修改</el-button>
                                <el-button type="danger" size="small" @click="remove(scope.row.id)">删除</el-button>
                            </template>
                        </Table>
                    </div>
                </div>
            </el-card>
        </div>
        <Add ref="addRef" :campus-id="campusId" :campus-list="campusList" :gender="gender" @saved="loadList" />
    </div>
</template>
<script setup lang="ts">
import { getCurrentInstance, onMounted, ref, computed } from 'vue'
import { FolderAdd } from '@element-plus/icons-vue'
import { ElMessageBox } from 'element-plus'
import { axiosPost } from '/@/utils/request'
import Add from './components/add.vue'
import BodyMap from './components/BodyMap.vue'
import { PART_LABELS } from './components/bodyPartKeys'

const { proxy }: any = getCurrentInstance()

export interface BodyPartRow {
    id: number
    campusId: number | null
    partKey: string
    partName: string
    gender?: string
    sort: number
    status: boolean
    depts?: { id: number; deptName: string; deptCode: string }[]
}

const campusId = ref<number | null>(null)
const gender = ref<'male' | 'female' | 'common'>('common')
const campusList = ref<any[]>([])
const options = computed(() =>
    campusList.value.length ? [{ label: '全部', value: null }, ...campusList.value.map((c: any) => ({ label: c.hosp_name, value: c.id }))] : []
)
const hasCampus = computed(() => campusList.value.length > 0)
const tableData = ref<BodyPartRow[]>([])
const selectedPartKey = ref<string | null>(null)
const addRef = ref<InstanceType<typeof Add>>()

const columns = computed(() => {
    const base = [
        { label: '部位标识', prop: 'partKey', width: 120 },
        { label: '部位名称', prop: 'partName', width: 120 },
        ...(hasCampus.value ? [{ label: '院区', prop: 'campusId', width: 100, formatter: (row: BodyPartRow) => row.campusId == null ? '全部' : (campusList.value.find((c: any) => c.id === row.campusId)?.hosp_name ?? String(row.campusId)) }] : []),
        { label: '性别', prop: 'gender', width: 80, formatter: (row: BodyPartRow) => ({ male: '男', female: '女', common: '通用' }[row.gender || 'common'] || '通用') },
        { label: '排序', prop: 'sort', width: 80 },
        { label: '关联科室', prop: 'depts' },
        { label: '操作', prop: 'operate', fixed: 'right', width: 260 },
    ]
    return base
})

const getCampus = async () => {
    const info = await axiosPost('/campus/find', {})
    if (info.code == 0) {
        campusList.value = info.response || []
        campusId.value = null
        loadList()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const change = (val: number | null) => {
    campusId.value = val
    selectedPartKey.value = null
    loadList()
}

const onGenderChange = () => {
    selectedPartKey.value = null
    loadList()
}

const loadList = async () => {
    const info = await axiosPost('/guidance/findAll', {
        campusId: campusId.value ?? undefined,
        gender: gender.value,
    })
    if (info.code == 0) {
        const raw = info.response?.response ?? info.response
        tableData.value = Array.isArray(raw) ? raw : []
    } else {
        proxy.$notify({ message: info.response || '获取列表失败', type: 'error' })
    }
}

const openAdd = (row?: BodyPartRow | { partKey: string; partName: string }) => {
    addRef.value?.open(row)
}

/** 人体图点击：已有部位则修改（含科室），无则先添加部位 */
const onBodyPartSelect = (partKey: string) => {
    selectedPartKey.value = partKey
    const row = tableData.value.find((r) => r.partKey === partKey && (r.gender === gender.value || r.gender === 'common'))
        || tableData.value.find((r) => r.partKey === partKey)
    if (row) {
        addRef.value?.open(row)
    } else {
        const partName = PART_LABELS[partKey as keyof typeof PART_LABELS] || partKey
        addRef.value?.open({ partKey, partName, gender: gender.value })
    }
}

const remove = async (id: number) => {
    try {
        await ElMessageBox.confirm('确定删除该部位吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
        })
    } catch {
        return
    }
    const info = await axiosPost('/guidance/remove', { id })
    if (info.code == 0) {
        proxy.$notify({ message: info.response || '删除成功', type: 'success' })
        loadList()
    } else {
        proxy.$notify({ message: info.response || '删除失败', type: 'error' })
    }
}

onMounted(() => {
    getCampus()
})
</script>
<style scoped lang="scss">
.mr5 {
    margin-right: 5px;
}
.guidance-layout {
    display: flex;
    gap: 24px;
    align-items: flex-start;
    flex-wrap: wrap;
}
.guidance-body-map {
    flex-shrink: 0;
    min-width: 200px;
}
.guidance-table-wrap {
    flex: 1;
    min-width: 400px;
}
</style>

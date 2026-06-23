<template>
    <el-dialog v-model="visible" title="部位" :close-on-click-modal="false" @close="close">
        <el-form :model="form" label-width="100px">
            <el-form-item label="部位标识" required>
                <el-input v-model="form.partKey" placeholder="如 head, chest，与3D人体区域一致" :disabled="!!form.id" />
            </el-form-item>
            <el-form-item label="部位名称" required>
                <el-input v-model="form.partName" placeholder="如 头部、胸部" />
            </el-form-item>
            <el-form-item v-if="campusOptions.length" label="院区">
                <el-select v-model="form.campusId" placeholder="不选则通用全部院区" clearable style="width: 100%">
                    <el-option label="全部（通用）" :value="null" />
                    <el-option v-for="c in campusOptions" :key="c.id" :label="c.hosp_name" :value="c.id" />
                </el-select>
            </el-form-item>
            <el-form-item label="适用性别">
                <el-radio-group v-model="form.gender">
                    <el-radio label="male">男</el-radio>
                    <el-radio label="female">女</el-radio>
                    <el-radio label="common">通用</el-radio>
                </el-radio-group>
            </el-form-item>
            <el-form-item label="排序">
                <el-input-number v-model="form.sort" :min="0" />
            </el-form-item>
            <el-form-item v-if="deptList.length" label="关联科室">
                <el-select v-model="selectedDeptIds" multiple filterable placeholder="选择科室（可多选）" style="width: 100%">
                    <el-option v-for="d in deptList" :key="d.id" :label="d.deptName" :value="d.id" />
                </el-select>
            </el-form-item>
        </el-form>
        <template #footer>
            <el-button @click="close">取消</el-button>
            <el-button type="primary" @click="submit">确定</el-button>
        </template>
    </el-dialog>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'
import { getCurrentInstance } from 'vue'
import { axiosPost } from '/@/utils/request'
import type { BodyPartRow } from '../index.vue'

const props = defineProps<{ campusId: number | null; campusList?: any[]; gender?: 'male' | 'female' | 'common' }>()
const emit = defineEmits<{ (e: 'saved', createdRow?: BodyPartRow): void }>()
const { proxy }: any = getCurrentInstance()

const visible = ref(false)
const form = ref<{ id?: number; campusId?: number | null; partKey: string; partName: string; gender?: string; sort: number }>({
    partKey: '',
    partName: '',
    gender: 'common',
    sort: 0,
})
const campusOptions = ref<any[]>([])
const deptList = ref<any[]>([])
const selectedDeptIds = ref<number[]>([])
watch(() => props.campusId, (v) => {
    if (form.value.id == null && form.value.campusId === undefined) form.value.campusId = v ?? null
})
watch(() => form.value.campusId, () => {
    if (visible.value) {
        selectedDeptIds.value = []
        getDept()
    }
})

/** row 可为完整行（编辑）、或仅含 partKey/partName/gender（从人体图点击新增） */
function open(row?: BodyPartRow | { partKey?: string; partName?: string; gender?: string }) {
    if (row && 'id' in row && row.id) {
        form.value = {
            id: row.id,
            campusId: row.campusId,
            partKey: row.partKey,
            partName: row.partName,
            gender: (row as BodyPartRow).gender || 'common',
            sort: row.sort ?? 0,
        }
        selectedDeptIds.value = (row.depts || []).map((d) => d.id)
    } else {
        selectedDeptIds.value = []
        form.value = {
            campusId: props.campusId ?? null,
            partKey: (row?.partKey as string) ?? '',
            partName: (row?.partName as string) ?? '',
            gender: (row?.gender as string) || props.gender || 'common',
            sort: 0,
        }
    }
    visible.value = true
    if (props.campusList?.length) {
        campusOptions.value = props.campusList
    } else {
        fetchCampusOptions().then((res) => { campusOptions.value = res })
    }
    getDept()
}

async function fetchCampusOptions() {
    const info = await axiosPost('/campus/find', {})
    return info.code == 0 ? (info.response || []) : []
}

function close() {
    visible.value = false
}

async function submit() {
    if (!form.value.partKey?.trim() || !form.value.partName?.trim()) {
        proxy.$notify({ message: '请填写部位标识和部位名称', type: 'warning' })
        return
    }
    if (form.value.id) {
        const info = await axiosPost('/guidance/update', {
            id: form.value.id,
            partKey: form.value.partKey,
            partName: form.value.partName,
            campusId: form.value.campusId ?? null,
            gender: form.value.gender || 'common',
            sort: form.value.sort,
        })
        if (info.code != 0) {
            proxy.$notify({ message: info.response || '修改失败', type: 'error' })
            return
        }
        await saveDepts(form.value.id)
        proxy.$notify({ message: '修改成功', type: 'success' })
        close()
        emit('saved')
    } else {
        const info = await axiosPost('/guidance/create', {
            campusId: form.value.campusId ?? null,
            partKey: form.value.partKey.trim(),
            partName: form.value.partName.trim(),
            gender: form.value.gender || 'common',
            sort: form.value.sort ?? 0,
        })
        if (info.code != 0) {
            proxy.$notify({ message: info.response || '添加失败', type: 'error' })
            return
        }
        const created = info.response && typeof info.response === 'object' && 'id' in info.response ? info.response as BodyPartRow : undefined
        const partId = created?.id
        if (partId != null) await saveDepts(partId)
        proxy.$notify({ message: '添加成功', type: 'success' })
        close()
        emit('saved', created)
    }
}

async function saveDepts(bodyPartId: number) {
    if (form.value.campusId == null) return
    await axiosPost('/guidance/setDepts', { bodyPartId, deptIds: selectedDeptIds.value })
}
const getDept = async () => {
    if (form.value.campusId == null) {
        deptList.value = []
        return
    }
    let info = await axiosPost('/deptclass/findAllDept', { campusId: form.value.campusId, classId: null,status: true })
    if (info.code == 0) {
        deptList.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}
defineExpose({ open })
</script>

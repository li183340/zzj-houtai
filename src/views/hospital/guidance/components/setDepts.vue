<template>
    <el-dialog v-model="visible" title="配置科室" :close-on-click-modal="false" width="500px" @close="close">
        <p class="mb10">部位：<strong>{{ currentRow?.partName }}</strong>（{{ currentRow?.partKey }}）</p>
        <p v-if="effectiveCampusId == null" class="dept-hint">该部位未指定院区，请先在列表中修改部位并选择院区后再配置科室。</p>
        <el-select
            v-else
            v-model="selectedDeptIds"
            multiple
            filterable
            placeholder="选择关联科室（可多选）"
            style="width: 100%"
            :loading="deptLoading"
        >
            <el-option
                v-for="d in deptList"
                :key="d.id"
                :label="d.deptName"
                :value="d.id"
            />
        </el-select>
        <template #footer>
            <el-button @click="close">取消</el-button>
            <el-button type="primary" :loading="saving" @click="submit">保存</el-button>
        </template>
    </el-dialog>
</template>
<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { getCurrentInstance } from 'vue'
import { axiosPost } from '/@/utils/request'
import type { BodyPartRow } from '../index.vue'

const props = defineProps<{ campusId: number | null }>()
const emit = defineEmits<{ (e: 'saved'): void }>()
const { proxy }: any = getCurrentInstance()

const visible = ref(false)
const currentRow = ref<BodyPartRow | null>(null)
const deptList = ref<{ id: number; deptName: string; deptCode: string }[]>([])
const selectedDeptIds = ref<number[]>([])
const deptLoading = ref(false)
const saving = ref(false)

const effectiveCampusId = computed(() => currentRow.value?.campusId ?? props.campusId)

watch(() => [props.campusId, currentRow.value?.campusId], () => {
    if (visible.value) loadDepts()
}, { deep: true })

async function loadDepts() {
    const cid = effectiveCampusId.value
    if (cid == null) {
        deptList.value = []
        return
    }
    deptLoading.value = true
    const info = await axiosPost('/deptclass/findAllDept', {
        campusId: cid,
        classId: null,
    })
    deptLoading.value = false
    if (info.code == 0) {
        deptList.value = Array.isArray(info.response) ? info.response : []
    } else {
        proxy.$notify({ message: info.response || '获取科室列表失败', type: 'error' })
    }
}

function open(row: BodyPartRow) {
    currentRow.value = row
    selectedDeptIds.value = (row.depts || []).map((d) => d.id)
    visible.value = true
    loadDepts()
}

function close() {
    visible.value = false
    currentRow.value = null
    selectedDeptIds.value = []
}

async function submit() {
    const id = currentRow.value?.id
    if (id == null) return
    if (effectiveCampusId.value == null) {
        proxy.$notify({ message: '该部位未指定院区，请先修改部位选择院区', type: 'warning' })
        return
    }
    saving.value = true
    const info = await axiosPost('/guidance/setDepts', {
        bodyPartId: id,
        deptIds: selectedDeptIds.value,
    })
    saving.value = false
    if (info.code == 0) {
        proxy.$notify({ message: info.response || '保存成功', type: 'success' })
        close()
        emit('saved')
    } else {
        proxy.$notify({ message: info.response || '保存失败', type: 'error' })
    }
}

defineExpose({ open })
</script>
<style scoped>
.mb10 { margin-bottom: 10px; }
.dept-hint { font-size: 12px; color: #909399; margin-bottom: 10px; }
</style>

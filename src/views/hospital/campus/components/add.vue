<template>
    <el-dialog
        v-model="visible"
        :title="title"
        :width="themeConfig.dialogWidth"
        :append-to-body="true"
        @close="handleClose"
    >
        <el-form :model="form" label-width="auto">
            <el-row :gutter="25">
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="院区名称" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="form.hosp_name" placeholder="请输入院区名称" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="院区编码" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="form.hosp_id" placeholder="请输入院区编码" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="院区地址">
                        <el-input v-model="form.hosp_address" placeholder="请输入院区地址" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="院区电话">
                        <el-input v-model="form.hosp_tel" placeholder="请输入院区电话" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                    <el-form-item label="展示图">
                        <el-upload
                            class="avatar-uploader"
                            :action="themeConfig.Url + '/upload/file'"
                            :headers="{ Authorization: token }"
                            :show-file-list="false"
                            :on-success="handleAvatarSuccess"
                            :before-upload="beforeUpload"
                            :data="{ dirName: '院区图' }"
                        >
                            <img v-if="form.img" :src="themeConfig.fileUrl + form.img" class="avatar" />
                            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
                        </el-upload>
                    </el-form-item>
                </el-col>
            </el-row>
        </el-form>
        <template #footer>
            <el-button @click="handleClose">取消</el-button>
            <el-button type="primary" @click="submit">{{ form.id ? '保存' : '添加' }}</el-button>
        </template>
    </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { axiosPost } from '/@/utils/request'
import { Campus } from '/@/types/interfaceType'
import { storeToRefs } from 'pinia'
import { useThemeConfig } from '/@/stores/themeConfig'
import { getCurrentInstance } from 'vue'

const props = defineProps<{
    showdrawer: boolean
    campusItem: Campus
    title: string
}>()
const emit = defineEmits(['close'])

const { proxy } = getCurrentInstance() as any
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

const token = sessionStorage.getItem('token')
const form = ref<Campus>({})
const visible = ref(false)

watch(
    () => props.showdrawer,
    (val) => {
        visible.value = val
        if (val) {
            form.value = props.campusItem?.id ? { ...props.campusItem } : {}
        }
    },
    { immediate: true }
)

watch(
    () => props.campusItem,
    (val) => {
        if (props.showdrawer && val) {
            form.value = val?.id ? { ...val } : {}
        }
    }
)

const submit = async () => {
    if (!form.value.hosp_name?.trim()) {
        proxy.$notify({ message: '请输入院区名称', type: 'warning' })
        return
    }
    if (!form.value.hosp_id?.trim()) {
        proxy.$notify({ message: '请输入院区编码', type: 'warning' })
        return
    }
    const url = form.value.id ? '/campus/update' : '/campus/create'
    const info = await axiosPost(url, form.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response ?? '操作成功', type: 'success' })
        handleClose()
    } else {
        proxy.$notify({ message: info.response ?? '操作失败', type: 'error' })
    }
}

const beforeUpload = (file: any) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif']
    if (!allowedTypes.includes(file.type)) {
        proxy.$notify({ message: '上传图片只能是 JPG/PNG/GIF 格式', type: 'error' })
        return false
    }
    return true
}

const handleAvatarSuccess = (res: any) => {
    const info = proxy.$decrypt(res)
    form.value.img = info.response
}

const handleClose = () => {
    visible.value = false
    form.value = {}
    emit('close')
}
</script>

<style scoped>
.avatar-uploader :deep(.el-upload) {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
}
.avatar-uploader :deep(.el-upload:hover) {
    border-color: var(--el-color-primary);
}
.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 100px;
    line-height: 100px;
    text-align: center;
    display: block;
}
.avatar {
    width: 178px;
    height: 100px;
    object-fit: cover;
}
</style>

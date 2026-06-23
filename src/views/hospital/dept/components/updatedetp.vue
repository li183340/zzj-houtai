<template>
    <el-dialog @close="close" v-model="showdrawer" title="修改" :width="themeConfig.dialogWidth" :append-to-body="true">
        <el-form :model="dept" label-width="auto">
            <el-row :gutter="25">
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="科室名称" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="dept.deptName" :disabled="true" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="分类名称" :rules="[{ required: true, message: '必填' }]">
                        <el-tree-select v-model="dept.classId" :data="deptClassList" :render-after-expand="false"
                            node-key="id" :props="{ label: 'className' }" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="排序（大到小）" :rules="[{ required: true, message: '必填' }]">
                        <el-input-number v-model="dept.sort" controls-position="right"  />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="是否启用" :rules="[{ required: true, message: '必填' }]">
                        <el-switch v-model="dept.status" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="科室图标" :rules="[{ required: true, message: '必填' }]">
                        <el-upload class="avatar-uploader" :action="themeConfig.Url + '/upload/file'"
                            :headers="{ Authorization: token }" :show-file-list="false"
                            :on-success="handleAvatarSuccess" :before-upload="beforeUpload" :data="{ dirName: '科室图标' }">
                            <img v-if="dept.icon" :src="themeConfig.fileUrl + dept.icon" class="avatar" />
                            <el-icon v-else class="avatar-uploader-icon">
                                <Plus />
                            </el-icon>
                        </el-upload>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                    <el-form-item label="科室介绍" :rules="[{ required: false, message: '非必填' }]">
                        <el-input v-model="dept.introduction"  :autosize="{ minRows: 2, maxRows: 4 }"
                            type="textarea" placeholder="Please input" />
                    </el-form-item>
                </el-col>
            </el-row>
        </el-form>
        <template #footer>
            <span class="dialog-footer">
                <el-button type="primary" @click="edit">确认</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    ref,
    watchEffect,
} from 'vue';



import { Plus } from '@element-plus/icons-vue';

import { Dept } from '/@/types/interfaceType';
import {
    axiosPost
} from '/@/utils/request';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';

const { proxy } = getCurrentInstance() as any
const props = defineProps(['deptItem', "showdrawer", "deptClassList"])
const emit = defineEmits(['closeDept'])
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

let dept = ref<Dept>({})
let showdrawer = ref(false)
let token = ref(sessionStorage.getItem('token'))


const edit = async () => {
    let info = await axiosPost('/deptclass/updateDept', dept.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        close()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

function close() {
    dept.value = {}
    emit('closeDept')
}

const beforeUpload = (file: File) => {
    // 首先检查文件类型
    const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
        proxy.$notify({
            message: "上传图片只能是 png,jpg,gif 格式!",
            type: "error"
        });
        return false;
    } else {
        return file
    }


};

const handleAvatarSuccess = (res: any) => {
    let info = proxy.$decrypt(res)
    if (res.code == 0) {
        dept.value.icon = info.response

    } else {
        proxy.$notify({ message: info.response, type: 'warning' })
    }

}
const handleAvatarError = (res: any) => {
    let info = proxy.$decrypt(res)
    proxy.$notify({ message: info.response, type: 'warning' })
}



watchEffect(() => {
    dept.value = props.deptItem
    showdrawer.value = props.showdrawer
})

</script>
<style scoped>
.avatar-uploader .el-upload {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
    border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    text-align: center;
}
</style>
<template>
    <el-dialog @close="close" v-model="showdrawer" :title="drawerTitle" :width="themeConfig.dialogWidth"
        :append-to-body="true">
        <div>
            <el-form label-position="left" :model="form" label-width="80px" ref="formRef">
                <el-row :gutter="35">
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="版本号" :rules="[{ required: true, message: '必填' }]">
                            <el-input v-model="form.versions" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="版本描述" :rules="[{ required: true, message: '必填' }]">
                            <el-input v-model="form.description" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="上传" :rules="[{ required: true, message: '必填' }]">
                            <el-upload class="el-upload-dragger" method="post"
                                :action="themeConfig.Url + '/version/file'" :headers="{ Authorization: token }"
                                :on-success="handleAvatarSuccess" :data="{ dirName: form.versions }"
                                @on-error="handleAvatarError" :before-upload="beforeUpload">

                                <div class="el-upload__text">
                                    <el-icon class="el-icon--upload"><upload-filled /></el-icon>
                                    <p>点击上传</p>
                                </div>

                            </el-upload>
                        </el-form-item>
                    </el-col>

                </el-row>
            </el-form>
        </div>
        <template #footer>
            <span class="dialog-footer">
                <el-button type="primary" @click="onSubmit">确认</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    ref,
    onMounted,
} from 'vue';
import { UploadFilled } from '@element-plus/icons-vue'
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';
import {
    Version
} from '../../../../types/interfaceType';
import { axiosPost } from '../../../../utils/request';

const { proxy } = getCurrentInstance() as any
const props = defineProps(["showdrawer", "drawerTitle"])
const emit = defineEmits(['close'])
let showdrawer = ref(false)
let drawerTitle = ref("")
let form = ref<Version>({})
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)
let token = ref(sessionStorage.getItem('token'))

//添加
const onSubmit = async () => {
    let info = await axiosPost('/version/create', form.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        close()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }

}

const beforeUpload = (file: File) => {
    // 首先检查文件类型
    console.log(file.type)
    const allowedTypes = ["application/x-zip-compressed","application/zip"];
    if (!allowedTypes.includes(file.type)) {
        proxy.$notify({
            message: "上传只能是 zip 格式!",
            type: "error"
        });
        return false;
    } else {
        if (form.value.versions) {
            return file
        } else {
            proxy.$notify({
                message: "请先填写版本号",
                type: "error"
            });
            return false;
        }
    }



};


const handleAvatarSuccess = (res: any) => {
    let info = proxy.$decrypt(res)
    console.log(info)
    if (res.code == 0) {
        form.value.filename = info.response
    } else {
        proxy.$elmessage({ message: info.response, type: 'warning' })
    }
}
const handleAvatarError = (res: any) => {
    let info = proxy.$decrypt(res)
    proxy.$elmessage({ message: info.response, type: 'warning' })
}

// 打开弹窗
const openDialog = () => {
    drawerTitle.value = '新增';
    form.value = {}
    showdrawer.value = true;
};


const close = () => {
    showdrawer.value = false
    form.value = {}
    emit('close')
}


onMounted(() => {
})

defineExpose({
    openDialog
})

</script>
<style scoped lang="scss">
.el-upload__text {
    width: 400px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}
</style>
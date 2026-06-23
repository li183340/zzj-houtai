<template>
    <el-dialog @close="close" v-model="showdrawer" title="医生" :width="themeConfig.dialogWidth" :append-to-body="true">
        <el-form  label-width="auto" :model="doctorItem">
            <el-row :gutter="25">
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="科室" :rules="[{ required: true, message: '必填' }]">
                        <el-select v-model="doctorItem.deptCode" placeholder="请选择所在科室" @change="change">
                            <el-option :label="item.deptName" :value="item.deptCode" v-for="(item, index) in props.deptList"
                                :key="index" />
                        </el-select>
                    </el-form-item>
                </el-col>

                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="医生名字" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="doctorItem.doctorName" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="医生职称" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="doctorItem.title" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="排序（大到小）" :rules="[{ required: true, message: '必填' }]">
                        <el-input-number v-model="doctorItem.sort" controls-position="right" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                    <el-form-item label="医生ID/编号 与his的保持一致" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="doctorItem.doctorCode" />
                    </el-form-item>
                </el-col>

                

                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                    <el-form-item label="医生擅长" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="doctorItem.goodAt" type="textarea" />
                    </el-form-item>
                </el-col>

                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                    <el-form-item label="医生介绍">
                        <el-input v-model="doctorItem.description" type="textarea" />
                    </el-form-item>
                </el-col>
                
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                    <el-form-item label="医生照片">
                        
                        <el-upload class="avatar-uploader" :action="themeConfig.Url + '/upload/file'"
                            :headers="{ Authorization: token }" :show-file-list="false"
                            :on-success="handleAvatarSuccess" :before-upload="beforeUpload" :data="{ dirName: '医生照片' }">
                            <img v-if="doctorItem.photoUrl" :src="themeConfig.fileUrl + doctorItem.photoUrl" class="avatar" />
                            <el-icon v-else class="avatar-uploader-icon">
                                <Plus />
                            </el-icon>
                        </el-upload>
                    </el-form-item>
                </el-col>

                
            </el-row>
        </el-form>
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
    watchEffect,
    ref,
} from 'vue';
import { Plus } from '@element-plus/icons-vue';
import {
    axiosPost
} from '/@/utils/request';
import { Doctor } from '/@/types/interfaceType';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';

const { proxy }: any = getCurrentInstance()
const props = defineProps(['doctorItem', "showdrawer",  "deptList"])
const emit = defineEmits(['close'])
let token = ref(sessionStorage.getItem('token'))
let doctorItem = ref<Doctor>({})
let showdrawer = ref(props.showdrawer)
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

const onSubmit = async () => {
    let info = await axiosPost(doctorItem.value.id?'/doctor/update':'/doctor/create', doctorItem.value)
    if (info.code == 0) {
        proxy.$elmessage({ message: info.response, type: 'success' })
        close()
    } else {
        proxy.$elmessage({ message: info.response, type: 'error' })
    }
}

function change(deptCode: string) {

    doctorItem.value.deptName = props.deptList.filter((item: any) => item.deptCode == deptCode)[0].deptName
}

function changeText(e: string) {
    doctorItem.value.description = e
}
function handleAvatarSuccess(res: any) {
    let info = proxy.$decrypt(res)
    console.log(info)
    doctorItem.value.photoUrl = info.response
}


const onEdit = async () => {
    let info = await axiosPost('/doctor/update', doctorItem.value)
    if (info.code == 0) {
        proxy.$elmessage({ message: info.response, type: 'success' })
        close()
    } else {
        proxy.$elmessage({ message: info.response, type: 'error' })
    }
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

function close() {
    doctorItem.value = {}
    emit('close')
}



watchEffect(() => {
    doctorItem.value = props.doctorItem
    showdrawer.value = props.showdrawer
})

</script>
<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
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
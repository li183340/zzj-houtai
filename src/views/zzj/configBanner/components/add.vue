<template>
    <el-dialog @close="close" v-model="showdrawer" :title="drawerTitle" :width="themeConfig.dialogWidth"
        :append-to-body="true">
        <el-form :model="form" label-width="auto">
            <el-row :gutter="25">
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="类型" :rules="[{ required: true, message: '必填' }]">
                        <el-select v-model="form.type" placeholder="类型选择" @change="form.url=''">
                            <el-option value="1" label="图片" />
                            <el-option value="2" label="视频" />
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="展示时间（秒）" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="form.time" placeholder="展示时间（秒）,视频时长（秒）" />
                    </el-form-item>
                </el-col>

                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="排序" :rules="[{ required: true, message: '必填' }]">
                        <el-input-number v-model="form.sort" controls-position="right" size="large" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="是否启用" :rules="[{ required: true, message: '必填' }]">
                        <el-switch v-model="form.disabled" class="ml-2"
                            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"  />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                    <el-form-item label="上传图片或视频" :rules="[{ required: true, message: '必填' }]">
                        <el-upload class="avatar-uploader" :action="themeConfig.Url + '/upload/file'"
                            :headers="{ Authorization: token }" :show-file-list="false"
                            :on-success="handleAvatarSuccess" :before-upload="beforeUpload" :data="{ dirName: '轮播' }">
                            <img v-if="form.url && form.type == '1'" :src="themeConfig.fileUrl + form.url"
                                class="avatar" />
                            <video v-if="form.url && form.type == '2'" :src="themeConfig.fileUrl + form.url" width="178"
                                height="178" controls autoplay muted>
                            </video>
                            <el-icon v-if="!form.url" class="avatar-uploader-icon">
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
    defineAsyncComponent,
} from 'vue';
import { Plus } from '@element-plus/icons-vue'
import { Banner } from '/@/types/interfaceType';
import {
    axiosPost
} from '/@/utils/request';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';

const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)
const Editor = defineAsyncComponent(() => import('/@/components/editor/index.vue'));

const { proxy }: any = getCurrentInstance()
const props = defineProps(['imageTextItem', "showdrawer", "drawerTitle"])
const emit = defineEmits(['close'])
const token = sessionStorage.getItem('token')

let form = ref<Banner>({})
let showdrawer = ref(props.showdrawer)
let drawerTitle = ref(props.drawerTitle)


const beforeUpload = (file: any) => {
    if (form.value.type == '1') {
        const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
        if (!allowedTypes.includes(file.type)) {
            proxy.$notify({
                message: "上传图片只能是 JPG/PNG/GIF 格式!",
                type: "error"
            });
            return false;
        }
    } else if (form.value.type == '2') {
        const allowedTypes = ['video/mp4', 'video/webm', 'video/ogg'];
        if (!allowedTypes.includes(file.type)) {
            proxy.$notify({
                message: "视频只能 mp4/webm/ogg 格式!",
                type: "error"
            });
            return false;
        }
    } else {
        proxy.$notify({
            message: "请先选择类型",
            type: "error"
        });
        return false;
    }

    return file



}


function handleAvatarSuccess(res: any) {
    let info = proxy.$decrypt(res)
    form.value.url = info.response
}



const onSubmit = async () => {
    let info = await axiosPost(form.value.id?'/config/updateBanner':'/config/createBanner', form.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        close()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

function close() {
    form.value = {}
    emit('close','3')
    showdrawer.value = false;
}

// 打开弹窗
const openDialog = (titles: string, item: Banner) => {
    drawerTitle.value = titles
    form.value = item
    showdrawer.value = true;
};

defineExpose({
    openDialog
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
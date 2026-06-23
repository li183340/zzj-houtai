<template>
    <el-dialog @close="close" v-model="showdrawer" title="页面轮播" :width="themeConfig.dialogWidth" :append-to-body="true">
        <div>
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="success" class="ml10" @click="open('添加', {})">
                        <el-icon>
                            <ele-FolderAdd />
                        </el-icon>
                        添加轮播
                    </el-button>

                </div>
                <Table :data="BannerTableData" :column="BannerColumns" :pageSize="7">
                    <template #type="scope">
                        <el-tag :type="scope.row.type == '1' ? 'success' : 'primary'">{{ scope.row.type == '1' ?
                            '图片' : '视频'
                            }}</el-tag>
                    </template>
                    <template #url="scope">
                        <el-image v-if="scope.row.type == '1'" style="width: 100px; height: 50px"
                            :preview-teleported="true" :src="themeConfig.fileUrl + scope.row.url" :zoom-rate="1.2"
                            :max-scale="7" :min-scale="0.2" :z-index="99999"
                            :preview-src-list="[themeConfig.fileUrl + scope.row.url]" show-progress :initial-index="4"
                            fit="cover" />
                        <video v-else :src="themeConfig.fileUrl + scope.row.url" width="100" height="50" controls
                            autoplay muted>
                        </video>
                    </template>
                    <template #disabled="scope">
                        <el-switch v-model="scope.row.disabled" class="ml-2"
                            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" :disabled="true" />
                    </template>
                    <template #operate="scope">
                        <el-button type="warning" @click="open('编辑', scope.row)">编辑</el-button>
                        <el-button type="danger" @click="delBanner(scope.row)">删除</el-button>
                    </template>
                </Table>
            </el-card>
        </div>
        <el-dialog v-model="drawer" :title="title" :width="themeConfig.dialogWidth" :append-to-body="true">
            <el-form :model="form" label-width="auto">
                <el-row :gutter="25">
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                        <el-form-item label="类型" :rules="[{ required: true, message: '必填' }]">
                            <el-select v-model="form.type" placeholder="类型选择" @change="form.url = ''">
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
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="上传图片或视频" :rules="[{ required: true, message: '必填' }]">
                            <el-upload class="avatar-uploader" :action="themeConfig.Url + '/upload/file'"
                                :headers="{ Authorization: token }" :show-file-list="false"
                                :on-success="handleAvatarSuccess" :before-upload="beforeUpload"
                                :data="{ dirName: `${terminalId}轮播` }">
                                <img v-if="form.url && form.type == '1'" :src="themeConfig.fileUrl + form.url"
                                    class="avatar" />
                                <video v-if="form.url && form.type == '2'" :src="themeConfig.fileUrl + form.url"
                                    width="178" height="178" controls autoplay muted>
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
    </el-dialog>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    ref,
    onMounted,
} from 'vue';
import { Plus } from '@element-plus/icons-vue'

import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';
import {
    Banner,
} from '../../../../types/interfaceType';
import { axiosPost } from '../../../../utils/request';

const { proxy } = getCurrentInstance() as any
const emit = defineEmits(['close'])
let showdrawer = ref(false)
let title = ref("")
let drawer = ref(false)
let form = ref<Banner>({})
let terminalId = ref<number>(0)
let BannerTableData = ref<Banner[]>([])
let BannerColumns = ref<any>([
    {
        label: "类型",
        prop: 'type',
    },

    {
        label: "内容",
        prop: 'url',
    },
    {
        label: "轮播时长",
        prop: 'time',
    },

    {
        label: "排序",
        prop: 'sort',
    },
    {
        label: "是否启用",
        prop: 'disabled',
    },

    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 160
    },
])

const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)
const token = sessionStorage.getItem('token')


const getBanner = async () => {
    let info = await axiosPost("/terminal/findBanner", {terminalId:terminalId.value})
    if (info.code == 0) {
        BannerTableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const delBanner = async (item: Banner) => {
    let info = await axiosPost("/terminal/removeBanner", { id: item.id })
    if (info.code == 0) {
        getBanner()
        proxy.$notify({ message: info.response, type: "success" })
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}
// 打开弹窗
const open = (titles: string, item: Banner) => {
    title.value = titles;
    form.value = item
    drawer.value = true;
};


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


const close = () => {
    drawer.value = false
    getBanner()
}

const onSubmit = async () => {
    form.value.terminalId = terminalId.value
    let info = await axiosPost(form.value.id ? '/terminal/updateBanner' : '/terminal/createBanner', form.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        close()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}


// 打开弹窗
const openDialog = (terminalIds: number) => {
    console.log(terminalIds)
    terminalId.value = terminalIds
    showdrawer.value = true;
    getBanner()
};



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
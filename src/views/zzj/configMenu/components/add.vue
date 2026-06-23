<template>
    <el-dialog v-model="showdrawer" title="自助机页面菜单配置" :width="themeConfig.dialogWidth" :append-to-body="true"
        @close="close">
       
        <el-form :model="form" label-width="100px" ref="FormRef">
            <el-row :gutter="35">
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                    <el-form-item label="上级菜单">
                        <el-tree-select v-model="form.parent" :data="PageMenuTableData" check-strictly
                            :render-after-expand="false" node-key="id" :props="{ label: 'text', disabled: () => false }" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="菜单类型" :rules="[{ required: true, message: '必填' }]">
                        <el-select v-model="form.type" placeholder="菜单类型">
                            <el-option label="首页菜单" value="1" />
                            <el-option label="身份识别菜单" value="2" />
                            <el-option label="支付菜单" value="3" />
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" >
                    <el-form-item label="大小级别" :rules="[{ required: true, message: '必填' }]">
                        <el-select v-model="form.level" placeholder="大小级别">
                            <el-option label="大" :value="2" />
                            <el-option label="小" :value="3" />
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="内容" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="form.text" placeholder="内容" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="内容（英文）">
                        <el-input v-model="form.enText" placeholder="内容（英文）" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="背景颜色">
                        <el-select v-model="form.bgColor" placeholder="#ffffff">
                            <el-option
                                v-for="item in bgColorOptions"
                                :key="item.value"
                                :label="item.value"
                                :value="item.value"
                            >
                                <div class="color-option">
                                    <el-tag :color="item.value" />
                                    <span>{{ item.name }} · {{ item.value }}</span>
                                </div>
                            </el-option>
                            <el-option label="#ffffff" value="#ffffff">
                                <div class="color-option">
                                    <el-tag color="#ffffff" /><span>纯白 · #ffffff</span>
                                </div>
                            </el-option>
                            <template #tag>
                                <el-tag :color="form.bgColor" />
                            </template>
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="跳转路由">
                        <el-input v-model="form.path" placeholder="跳转路由" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type == '3'">
                    <el-form-item label="业务显示">
                        <el-input-tag v-model="form.business" placeholder="业务显示，输入'挂号/gh'，'门诊/mz'，回车添加多个"
                            aria-label="回车" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="排序" :rules="[{ required: true, message: '必填' }]">
                        <el-input-number v-model="form.sort" controls-position="right" placeholder="排序" class="w100" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type == '1'">
                    <el-form-item label="关闭时段">
                        <el-input v-model="form.disabledTime" placeholder="19:00:00-23:00:00" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="form.type == '1'">
                    <el-form-item label="步骤条">
                        <el-input-tag v-model="form.steps" placeholder="输入步骤 ‘身份识别’，回车" aria-label="" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="是否启用" :rules="[{ required: true, message: '必填' }]">
                        <el-switch v-model="form.disabled" class="ml-2"
                            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type == '1'">
                    <el-form-item label="跳转身份识别">
                        <el-switch v-model="form.isLogin" class="ml-2"
                            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
                    </el-form-item>
                </el-col>
                <!-- <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type == '2'">
                    <el-form-item label="建档身份识别">
                        <el-switch v-model="form.isSignup" class="ml-2"
                            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
                    </el-form-item>
                </el-col> -->
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="关联硬件">
                        <el-select v-model="form.device" placeholder="关联硬件">
                            <el-option value="idcard" label="idcard/身份证读卡器" />
                            <el-option value="lisprint" label="lisprint/报告打印机" />
                            <el-option value="receipts" label="receipts/凭条打印机" />
                            <el-option value="magcard" label="magcard/读卡器" />
                            <el-option value="label" label="label/标签打印机" />
                        </el-select>
                    </el-form-item>
                </el-col>

                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="图标">
                        <el-upload class="avatar-uploader" :action="themeConfig.Url + '/upload/file'"
                            :headers="{ Authorization: token }" :show-file-list="false" :data="{ dirName: '页面菜单' }"
                            :on-success="handleAvatarSuccessIcon" :before-upload="beforeUpload">
                            <img v-if="form.icon" :src="themeConfig.fileUrl + form.icon" class="avatar" />
                            <el-icon v-else class="avatar-uploader-icon">
                                <Plus />
                            </el-icon>
                        </el-upload>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="背景图">
                        <el-upload class="avatar-uploader" :action="themeConfig.Url + '/upload/file'"
                            :headers="{ Authorization: token }" :show-file-list="false" :data="{ dirName: '页面菜单' }"
                            :on-success="handleAvatarSuccess" :before-upload="beforeUpload">
                            <img v-if="form.bgImg" :src="themeConfig.fileUrl + form.bgImg" class="avatar" />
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
                <el-button type="primary" @click="onSubmitrole">确认</el-button>
            </span>
        </template>
    </el-dialog>

</template>

<script setup lang="ts">
import {
    getCurrentInstance,
    ref,
} from 'vue';

import { storeToRefs } from 'pinia';

import { Plus } from '@element-plus/icons-vue';
const emit = defineEmits(['close'])

import {
    Page_menu,
} from '/@/types/interfaceType';
import { axiosPost } from '/@/utils/request';
import { useThemeConfig } from '/@/stores/themeConfig';


const storesThemeConfig = useThemeConfig();
const { themeConfig } = storeToRefs(storesThemeConfig);

const { proxy } = getCurrentInstance() as any

let showdrawer = ref(false)
let form = ref<Page_menu>({})
let PageMenuTableData = ref<Page_menu[]>([])
let title = ref('')
const token = sessionStorage.getItem('token')

/** 清新明亮系背景色（适合自助机大屏，饱和度高、视觉轻快） */
const bgColorOptions = [
    { name: '天青', value: '#5BCEFA' },
    { name: '樱花粉', value: '#FF8FAB' },
    { name: '柠檬黄', value: '#FFD166' },
    { name: '薄荷绿', value: '#06D6A0' },
    { name: '薰衣草', value: '#9B5DE5' },
    { name: '活力橙', value: '#FF8500' },
    { name: '孔雀蓝', value: '#00B4D8' },
    { name: '珊瑚红', value: '#EF476F' },
]



const beforeUpload = (file: any) => {
    const allowedTypes = ["image/jpeg", "image/png"];
    if (!allowedTypes.includes(file.type)) {
        proxy.$notify({
            message: "上传图片只能是 JPG/png 格式!",
            type: "error"
        });
        return false;
    }

    return file
}

function handleAvatarSuccess(res: any) {
    let info = proxy.$decrypt(res)
    console.log(info)
    form.value.bgImg = info.response
}
function handleAvatarSuccessIcon(res: any) {
    let info = proxy.$decrypt(res)
    console.log(info)
    form.value.icon = info.response
}


const onSubmitrole = async () => {
    form.value.typeName = form.value.type == '1' ? '首页菜单' : form.value.type == '2' ? '身份识别菜单' : form.value.type == '3' ? '支付菜单' : '住院业务'
    let info = await axiosPost(title.value == '添加' ? "/config/createPageMenu" : "/config/updatePageMenu", form.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        close()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

// 打开弹窗
const openDialog = (titles: string, item: Page_menu, PageMenuTableDatas: Page_menu[]) => {
    title.value = titles
    form.value = item
    // 统一级别类型，避免 select 值类型不一致显示成原始数字
    if (form.value.level !== undefined && form.value.level !== null) {
        form.value.level = Number(form.value.level) as any
    }
    PageMenuTableData.value = PageMenuTableDatas
    showdrawer.value = true;
};
const close = () => {
    emit('close', '2')
    showdrawer.value = false
}

defineExpose({
    openDialog
})

</script>

<style scoped lang="scss">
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
    width: 160px;
    height: 160px;
    text-align: center;
}

.avatar {
    width: 160px;
    height: 160px;
}

.demo-image__error .image-slot {
    font-size: 30px;
}

.demo-image__error .image-slot .el-icon {
    font-size: 30px;
}

.demo-image__error .el-image {
    width: 100%;
    height: 200px;
}

.color-option {
    display: flex;
    align-items: center;
    gap: 8px;
}
</style>

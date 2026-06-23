<template>
    <el-dialog @close="close" v-model="showdrawer" title="页面按钮" :width="themeConfig.dialogWidth" :append-to-body="true">
        <div>
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-row :gutter="35">
                        <el-col :xs="24" :sm="9" :md="9" :lg="9" :xl="9" class="mb20">
                            <el-button type="success" class="ml10" @click="open('添加', {})">
                                <el-icon>
                                    <ele-FolderAdd />
                                </el-icon>
                                添加按钮
                            </el-button>

                        </el-col>

                        <el-col :xs="24" :sm="9" :md="9" :lg="9" :xl="9" class="mb20">
                            <el-select v-model="type" placeholder="菜单类型" class="ml10" @change="getPagemenu">
                                <el-option label="全部" :value="null" />
                                <el-option label="首页菜单" value="1" />
                                <el-option label="身份识别菜单" value="2" />
                                <el-option label="支付菜单" value="3" />
                            </el-select>
                        </el-col>


                    </el-row>

                </div>
                <Table :data="PageMenuTableData" :column="PageMenuColumns" :pageSize="6" row-key="id"
                    :tree-props="{ children: 'children', hasChildren: 'hasChildren' }">
                    <template #icon="scope">
                        <el-image v-if="scope.row.icon" style="width: 100px; height: 50px" :preview-teleported="true"
                            :src="themeConfig.fileUrl + scope.row.icon" :zoom-rate="1.2" :max-scale="7" :min-scale="0.2"
                            :z-index="99999" :preview-src-list="[themeConfig.fileUrl + scope.row.icon]" show-progress
                            :initial-index="4" fit="cover" />
                    </template>
                    <template #bgImg="scope">
                        <el-image v-if="scope.row.bgImg" style="width: 100px; height: 50px" :preview-teleported="true"
                            :src="themeConfig.fileUrl + scope.row.bgImg" :zoom-rate="1.2" :max-scale="7"
                            :z-index="99999" :min-scale="0.2"
                            :preview-src-list="[themeConfig.fileUrl + scope.row.bgImg]" show-progress :initial-index="4"
                            fit="cover" />
                    </template>
                    <template #bgColor="scope">
                        <el-tag :color="scope.row.bgColor" /> {{ scope.row.bgColor }}
                    </template>
                    <template #disabled="scope">
                        <el-switch v-model="scope.row.disabled" class="ml-2"
                            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" :disabled="true" />
                    </template>
                    <template #operate="scope">
                        <el-button type="warning" @click="open('编辑', scope.row)">编辑</el-button>
                        <el-button type="danger" @click="delPageMenu(scope.row)">删除</el-button>
                    </template>
                </Table>
            </el-card>
        </div>
        <el-dialog v-model="drawer" :title="title" :width="themeConfig.dialogWidth" :append-to-body="true">
            <el-form :model="form" label-width="auto" ref="FormRef" v-if="!form.text">
                <el-row :gutter="35">
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                        <el-form-item label="选择添加按钮" :rules="[{ required: true, message: '必填' }]">
                            <el-tree-select v-model="form" :data="configPageMenu" check-strictly
                                :render-after-expand="false" node-key="id" @change="treeSelectChange"
                                :props="{ label: 'text', disabled: () => false }" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <el-form :model="form" label-width="100px" ref="FormRef" v-else>
                <el-row :gutter="35">
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="上级菜单">
                            <el-tree-select v-model="form.parent" :data="PageMenuTableData" check-strictly
                                :render-after-expand="false" node-key="id"
                                :props="{ label: 'text', disabled: () => false }" />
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
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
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
                        <el-form-item label="排序">
                            <el-input-number v-model="form.sort" controls-position="right" placeholder="排序"
                                class="w100" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type == '1'">
                        <el-form-item label="关闭时段">
                            <el-input v-model="form.disabledTime" placeholder="19:00:00-23:00:00" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="form.type == '1'">
                        <el-form-item label="步骤条">
                            <el-input-tag v-model="form.steps" placeholder="输入步骤 ‘身份识别’，回车添加多个" aria-label="回车" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                        <el-form-item label="是否启用">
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
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type == '2'">
                        <el-form-item label="建档身份识别">
                            <el-switch v-model="form.isSignup" class="ml-2"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
                        </el-form-item>
                    </el-col>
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
                                :headers="{ Authorization: token }" :show-file-list="false"
                                :data="{ dirName: `${terminalId}页面菜单` }" :on-success="handleAvatarSuccessIcon"
                                :before-upload="beforeUpload">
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
                                :headers="{ Authorization: token }" :show-file-list="false"
                                :data="{ dirName: `${terminalId}页面菜单` }" :on-success="handleAvatarSuccess"
                                :before-upload="beforeUpload">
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
    Page_menu,
} from '../../../../types/interfaceType';
import { axiosPost } from '../../../../utils/request';

const { proxy } = getCurrentInstance() as any
const emit = defineEmits(['close'])
let showdrawer = ref(false)
let title = ref("")
let drawer = ref(false)
let form = ref<Page_menu>({})
let terminalId = ref<number>(0)
let PageMenuTableData = ref<Page_menu[]>([])
let PageMenuColumns = ref<any>([
    {
        label: "内容",
        prop: 'text',
        width: 120
    },
    {
        label: "内容（英文）",
        prop: 'enText',
    },
    {
        label: "菜单类型",
        prop: 'typeName',

    },
    {
        label: "大小级别",
        prop: 'level',
    },
    {
        label: "图标",
        prop: 'icon',
        color: "#000"
    },
    {
        label: "背景图",
        prop: 'bgImg',
    },
    {
        label: "背景颜色",
        prop: 'bgColor',
    },

    {
        label: "跳转路由",
        prop: 'path',
    },
    {
        label: "关闭时段",
        prop: 'disabledTime',
    },
    {
        label: "排序",
        prop: 'sort',
    },
    {
        label: "启用",
        prop: 'disabled',
    },


    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 160
    },
])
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
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)
const token = sessionStorage.getItem('token')
let configPageMenu = ref<Page_menu[]>([])
let type = ref('1')

const getPagemenu = async () => {
    let info = await axiosPost("/terminal/findPageMenu", { terminalId: terminalId.value, type: type.value })
    if (info.code == 0) {
        PageMenuTableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const delPageMenu = async (item: Page_menu) => {
    let info = await axiosPost("/terminal/removePageMenu", { terminalId: terminalId.value, id: item.id })
    if (info.code == 0) {
        getPagemenu()
        proxy.$notify({ message: info.response, type: "success" })
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}
// 打开弹窗
const open = (titles: string, item: Page_menu) => {
    title.value = titles;
    form.value = item
    drawer.value = true;
};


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



const close = () => {
    drawer.value = false
    form.value = {}
    getPagemenu()
}



const onSubmitrole = async () => {
    form.value.typeName = form.value.type == '1' ? '首页菜单' : form.value.type == '2' ? '身份识别菜单' : form.value.type == '3' ? '支付菜单' : '住院业务'
    form.value.terminalId = terminalId.value
    let info = await axiosPost(title.value == '添加' ? "/terminal/createPageMenu" : "/terminal/updatePageMenu", form.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        close()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const getConfigPagemenu = async () => {
    let info = await axiosPost("/config/findPageMenu", {})
    if (info.code == 0) {
        configPageMenu.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}
const treeSelectChange = async (value: number) => {
    console.log(value)
    let params = {
        id: value
    }
    const info = await axiosPost('/config/findOnePageMenu', params)
    if (info.code == 0) {
        form.value = info.response

    } else {
        proxy.$notify({ message: info.response, type: "error" })

    }
}

// 打开弹窗
const openDialog = (terminalIds: number) => {
    terminalId.value = terminalIds
    showdrawer.value = true;
    getPagemenu()
};

onMounted(() => {
    getConfigPagemenu()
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
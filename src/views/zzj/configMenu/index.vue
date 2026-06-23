<template>
    <div>
        <div class="table-demo-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="success" class="ml10"
                        @click="DialogPagemenuRef.openDialog('添加', {}, PageMenuTableData)">
                        <el-icon>
                            <ele-FolderAdd />
                        </el-icon>
                        添加按钮
                    </el-button>
                    <el-select v-model="type" placeholder="菜单类型" class="ml10" @change="getPagemenu" style="width: 150px;">
                        <el-option label="全部" :value="null" />
                        <el-option label="首页菜单" value="1" />
                        <el-option label="身份识别菜单" value="2" />
                        <el-option label="支付菜单" value="3" />
                    </el-select>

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
                        <el-button type="warning"
                            @click="DialogPagemenuRef.openDialog('编辑', scope.row, PageMenuTableData)">编辑</el-button>
                        <el-button type="danger" @click="delPageMenu(scope.row)">删除</el-button>
                    </template>
                </Table>
            </el-card>
        </div>
        <add ref="DialogPagemenuRef" @close="close" />

    </div>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    onMounted,
    ref,
} from 'vue';

import { storeToRefs } from 'pinia';

import add from './components/add.vue'
import {
    Page_menu,
} from '/@/types/interfaceType';
import { axiosPost } from '/@/utils/request';
import { useThemeConfig } from '/@/stores/themeConfig';


const storesThemeConfig = useThemeConfig();
const { themeConfig } = storeToRefs(storesThemeConfig);

const { proxy } = getCurrentInstance() as any

let type = ref<string | null>(null)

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

let DialogPagemenuRef = ref()




const getPagemenu = async () => {
    let info = await axiosPost("/config/findPageMenu", {type:type.value})
    if (info.code == 0) {
        PageMenuTableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const delPageMenu = async (item: Page_menu) => {
    let info = await axiosPost("/config/removePageMenu", { id: item.id })
    if (info.code == 0) {
        getPagemenu()
        proxy.$notify({ message: info.response, type: "success" })
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const close = (type: string) => {
    getPagemenu()

}

onMounted(() => {
    getPagemenu()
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
</style>

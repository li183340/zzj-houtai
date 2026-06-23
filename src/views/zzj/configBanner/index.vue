<template>
    <div>
        <div class="table-demo-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-button type="success" class="ml10" @click="DialogBannerRef.openDialog('添加', {})">
                        <el-icon>
                            <ele-FolderAdd />
                        </el-icon>
                        添加轮播
                    </el-button>
                </div>
                <Table :data="BannerTableData" :column="BannerColumns" >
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
                        <el-button type="warning" @click="DialogBannerRef.openDialog('编辑', scope.row)">编辑</el-button>
                        <el-button type="danger" @click="delBanner(scope.row)">删除</el-button>
                    </template>
                </Table>
            </el-card>
        </div>
        <add ref="DialogBannerRef" @close="close" />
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
    Banner,

} from '/@/types/interfaceType';
import { axiosPost } from '/@/utils/request';
import { useThemeConfig } from '/@/stores/themeConfig';


const storesThemeConfig = useThemeConfig();
const { themeConfig } = storeToRefs(storesThemeConfig);

const { proxy } = getCurrentInstance() as any

let activeName = ref('1')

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
let DialogBannerRef = ref()


const getBanner = async () => {
    let info = await axiosPost("/config/findBanner", {})
    if (info.code == 0) {
        BannerTableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const delBanner = async (item: Banner) => {
    let info = await axiosPost("/config/removeBanner", { id: item.id })
    if (info.code == 0) {
        getBanner()
        proxy.$notify({ message: info.response, type: "success" })
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}


const close = (type: string) => {
    getBanner();
}

onMounted(() => {
    getBanner()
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

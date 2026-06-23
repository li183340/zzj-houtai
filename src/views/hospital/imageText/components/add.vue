<template>
    <el-dialog @close="close" v-model="showdrawer" :title="drawerTitle" :width="themeConfig.dialogWidth">

        <el-form :model="form" label-width="auto">
            <el-row :gutter="25">

                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="标题" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="form.title" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                    <el-form-item label="公告内容" :rules="[{ required: true, message: '必填' }]">
                        <Editor v-model:get-html="form.text" :disable="false" :imgUrl="'/upload/file'"
                            uploadIdName="imgandtext" dirName="医院公告" height="400px" />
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

import {
    Imgandtext
} from '/@/types/interfaceType';

import { axiosPost } from '/@/utils/request';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';
const Editor = defineAsyncComponent(() => import('/@/components/editor/index.vue'));

const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)
const { proxy }: any = getCurrentInstance()


let form = ref<Imgandtext>({})
let showdrawer = ref(false)
let drawerTitle = ref("")



const onSubmit = async () => {
    let info = await axiosPost(form.value.id ? '/imgandtext/update' : '/imgandtext/create', form.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        close()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

function close() {
    form.value = {}
    showdrawer.value = false
}

const openDialog = (items: Imgandtext, drawerTitles: string) => {
    form.value = items
    drawerTitle.value = drawerTitles
    showdrawer.value = true
}

defineExpose({
    openDialog
})
</script>
<style scoped></style>
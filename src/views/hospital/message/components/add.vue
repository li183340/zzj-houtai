<template>

    <el-dialog @close="close" v-model="showdrawer" :title="drawerTitle" :width="themeConfig.dialogWidth"
        :append-to-body="true">
        <div>
            <el-form :model="form" label-width="auto">
                <el-row :gutter="25">
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                        <el-form-item label="路由">
                            <el-input v-model="form.route" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="内容">
                            <el-input v-model="form.text" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                        <el-form-item label="是启用：">
                            <el-switch v-model="form.status" size="small" />
                        </el-form-item>
                    </el-col>

                </el-row>
            </el-form>
        </div>
        <template #footer>
            <span class="dialog-footer">
                <el-button type="primary" @click="edit" v-if="form.id">修改</el-button>
                <el-button type="primary" @click="add" v-else>添加</el-button>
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

import { Edit } from '@element-plus/icons-vue';

import { Message } from '/@/types/interfaceType';
import {
    axiosPost
} from '/@/utils/request';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';

const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

const { proxy } = getCurrentInstance() as any
const props = defineProps(['messageItem', "showdrawer", "drawerTitle"])
const emit = defineEmits(['close'])
let form = ref<Message>({})
let showdrawer = ref(false)
let drawerTitle = ref("")



const add = async () => {
    let info = await axiosPost("/message/create", form.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        close()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}


const edit = async () => {
    let info = await axiosPost("/message/update", form.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        close()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}


function close() {
    form.value = {}
    emit('close')
}

watchEffect(() => {
    form.value = props.messageItem
    showdrawer.value = props.showdrawer
    drawerTitle.value = props.drawerTitle
})

</script>
<style scoped></style>
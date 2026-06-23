<template>

    <el-dialog @close="close" v-model="showdrawer" :title="drawerTitle" :width="themeConfig.dialogWidth"
        :append-to-body="true">
        <div>
            <el-form :model="form" label-width="auto" >
                <el-form-item label="接口权限" :rules="[{ required: true, message: '必填' }]">
                    <el-input v-model="form.apiAuth" />
                </el-form-item>
            </el-form>
        </div>
        <template #footer>
				<span class="dialog-footer">
					<el-button type="primary" @click="add" >确认</el-button>
				</span>
			</template>
    </el-dialog>


</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    onMounted,
    ref,
    watchEffect,
} from 'vue';


import { Edit } from '@element-plus/icons-vue';

import {
    axiosPost,
} from '../../../../utils/request';
import { useThemeConfig } from '/@/stores/themeConfig';
import { storeToRefs } from 'pinia';

const { proxy } = getCurrentInstance() as any
const emit = defineEmits(['close'])
let form = ref({ apiAuth: "" })
let showdrawer = ref(false)
let drawerTitle = ref("")
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

// 打开弹窗
const openDialog = () => {
	
    drawerTitle.value = '接口权限';
    showdrawer.value = true
};



const add = async () => {
    let info = await axiosPost("/menu/createApiAuth", form.value)
    if (info.code == 0) {
        proxy.$elmessage({ message: info.response, type: 'success' })
        close()
    } else {
        proxy.$elmessage({ message: info.response, type: 'error' })
    }
}



const close = () => {
    showdrawer.value = false
    emit('close')
}


defineExpose({
	openDialog,
});
</script>
<style scoped></style>
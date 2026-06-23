<template>
    <el-dialog @close="close" v-model="showdrawer" :title="drawerTitle" :width="themeConfig.dialogWidth"
        :append-to-body="true">
        <el-form :model="form" label-width="80px" ref="ruleFormRef">
            <el-row :gutter="35">
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="终端型号" prop="value" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="form.model" placeholder="终端型号" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="设备类型" prop="identify"
                        :rules="[{ required: true, message: '必填' }]">
                         <el-select v-model="form.identify" placeholder="设备类型" >
                            <el-option value="idcard" label="idcard/身份证读卡器" />
                            <el-option value="lisprint" label="lisprint/报告打印机" />
                            <el-option value="receipts" label="receipts/凭条打印机" />
                            <el-option value="magcard" label="magcard/读卡器" />
                            <el-option value="label" label="label/标签打印机" />
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="名称" prop="name"
                        :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="form.name" placeholder="名称" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="名称值" prop="value" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="form.value" placeholder="名称值" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="端口/串口" prop="value" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="form.portcom" placeholder="端口/串口" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="波特率" prop="buad" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="form.baud" placeholder="波特率" />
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
    onMounted,
} from 'vue';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';
import {
    Device
} from '../../../../types/interfaceType';
import { axiosPost } from '../../../../utils/request';

const { proxy } = getCurrentInstance() as any
const emit = defineEmits(['close'])
let showdrawer = ref(false)
let drawerTitle = ref("")
let form = ref<Device>({})
let ruleFormRef = ref()
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)



// 打开弹窗
const openDialog = (titles: string, item: Device) => {
    drawerTitle.value = titles;
    form.value = item
    showdrawer.value = true;
};


const onSubmitrole = async () => {
    let info = await axiosPost(form.value.id?'/device/update':'/device/create', form.value)
    if (info.code == 0) {
        close()
        proxy.$notify({ message: info.response, type: "success" })
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}




const close = () => {
    showdrawer.value = false
    form.value = {}
    emit('close','4')
}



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
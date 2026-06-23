<template>
    <el-dialog @close="close" v-model="showdrawer" :title="drawerTitle" :width="themeConfig.dialogWidth"
        :append-to-body="true">
        <el-form :model="form" label-width="80px" ref="ruleFormRef">
            <el-row :gutter="35">
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="配置码" prop="code"
                        :rules="[{ required: true, validator: validatorCode, trigger: 'blur' }]">
                        <el-input v-model="form.code" placeholder="配置码" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="配置名称" prop="name" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="form.name" placeholder="配置名称" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="配置值" prop="value" :rules="[{ required: true, message: '必填' }]">
                        <el-input v-model="form.value" placeholder="配置值" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="排序" prop="sort" :rules="[{ required: true, message: '必填' }]">
                        <el-input-number v-model="form.sort" controls-position="right" placeholder="排序" class="w100" />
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
import { Edit, Delete } from '@element-plus/icons-vue'
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';
import {
    Config,
    Version
} from '../../../../types/interfaceType';
import { axiosPost } from '../../../../utils/request';

const { proxy } = getCurrentInstance() as any
const emit = defineEmits(['close'])
let showdrawer = ref(false)
let drawerTitle = ref("")
let configStatus = ref<Config[]>([])
let drawer = ref(false)
let form = ref<Config>({})
let ruleFormRef = ref()
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)




const input = (value: string | number) => {
    console.log(value)
}
// 打开弹窗
const openDialog = (titles: string, item: Config) => {
    drawerTitle.value = titles;
    form.value = item
    showdrawer.value = true;
};

const validatorCode = async (rule: any, value: any, callback: any) => {
    console.log(value)
    if (value === '') {
        callback(new Error())
    } else {
        if (configStatus.value.some(item => item.code == value)) callback(new Error('重复配置码'))

    }
}
const onSubmitrole = async () => {
    let info = await axiosPost(form.value.id?'/config/update':'/config/create', form.value)
    if (info.code == 0) {
        close()
        proxy.$notify({ message: info.response, type: "success" })
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}




const close = () => {
    showdrawer.value = false
    emit('close','1')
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
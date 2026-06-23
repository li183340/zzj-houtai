<template>
    <el-dialog @close="close" v-model="showdrawer" :title="drawerTitle" :width="themeConfig.dialogWidth"
        :append-to-body="true">
        <div>
            <el-form label-position="left" :model="form" label-width="80px" ref="formRef">
                <el-row :gutter="35">
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="账号" :rules="[{ required: true, message: '必填' }]">
                            <el-input v-model="form.userName" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="密码" :rules="[{ required: true, message: '必填' }]">
                            <el-input v-model="form.password" show-password type="passwrod" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="确认密码" :rules="[{ required: true, message: '必填' }]">
                            <el-input v-model="password" type="passwrod" show-password @blur="passwordblur" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="昵称" :rules="[{ required: true, message: '必填' }]">
                            <el-input v-model="form.nickName" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="所在部门" :rules="[{ required: true, message: '必填' }]">
                            <el-input v-model="form.department" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="角色" :rules="[{ required: true, message: '必填' }]">
                            <el-select v-model="form.roleId" placeholder="请选择用户角色" style="width: 240px">
                                <el-option v-for="(item, index) in authList" :key="index" :label="item.name"
                                    :value="item.id" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="性别" :rules="[{ required: true, message: '必填' }]">
                            <el-select v-model="form.sex" placeholder="请选择用户性别" style="width: 240px">
                                <el-option label="男" value="男" />
                                <el-option label="女" value="女" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                        <el-form-item label="联系电话" :rules="[{ required: true, message: '必填' }]">
                            <el-input v-model="form.phone" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
        </div>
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
    ref,
    onMounted,
} from 'vue';

import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';
import {
    Auth,
    Manage,
} from '../../../../types/interfaceType';
import { axiosPost } from '../../../../utils/request';

const { proxy } = getCurrentInstance() as any
const props = defineProps(['manageItem', "showdrawer", "drawerTitle"])
const emit = defineEmits(['close'])
let showdrawer = ref(false)
let drawerTitle = ref("")
let form = ref<Manage>({})
let password = ref('')
let authList = ref<Auth[]>([])
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)
let user = ref(proxy.$getSession('user'))

//添加
const onSubmit = async () => {
    let info = await axiosPost('/user/sign', form.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        close()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }

}

//获取权限角色
const getAuth = async () => {
    let info = await axiosPost('/auth/findAll', { level: user.value.level })
    if (info.code == 0) {
        authList.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

//确认密码
const passwordblur = () => {
    if (form.value.password != password.value) {
        proxy.$notify({ message: '确认密码错误', type: 'error' })
        password.value = ''
    }
}

// 打开弹窗
const openDialog = () => {
    drawerTitle.value = '新增人员';
    form.value = {}
    showdrawer.value = true;
};


const close = () => {
    showdrawer.value = false
    form.value = {}
    emit('close')
}


onMounted(() => {
    getAuth()
})

defineExpose({
    openDialog
})

</script>
<style scoped>
.breadcrumb {
    height: 100px;
}

.avatar-uploader .avatar {
    width: 150px;
    height: 178px;
    display: block;
}
</style>
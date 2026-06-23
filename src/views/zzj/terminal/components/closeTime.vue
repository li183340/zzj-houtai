<template>
    <el-dialog  v-model="showdrawer" title="关机时间" :width="themeConfig.dialogWidth" :append-to-body="true">
      
            <el-form :model="form" label-width="100px" ref="FormRef" >
                <el-row :gutter="35">
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                        <el-form-item label="类型" :rules="[{ required: true, message: '必填' }]">
                            <el-select v-model="form.type" placeholder="设置类型">
                                <el-option label="按周设置" value="1" />
                                <el-option label="按天设置" value="0" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type=='0'">
                        <el-form-item label="每天" >
                            <el-input v-model="form.day" placeholder="每天关机时间" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type=='1'">
                        <el-form-item label="周一">
                            <el-input v-model="form.mon" placeholder="周一关机时间" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type=='1'">
                        <el-form-item label="周二">
                            <el-input v-model="form.tue" placeholder="周二关机时间" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type=='1'">
                        <el-form-item label="周三">
                            <el-input v-model="form.web" placeholder="周三关机时间" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type=='1'">
                        <el-form-item label="周四">
                            <el-input v-model="form.thu" placeholder="周四关机时间" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type=='1'">
                        <el-form-item label="周五">
                            <el-input v-model="form.fri" placeholder="周五关机时间" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type=='1'">
                        <el-form-item label="周六">
                            <el-input v-model="form.sta" placeholder="周六关机时间" />
                        </el-form-item>
                    </el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="form.type=='1'">
                        <el-form-item label="周日">
                            <el-input v-model="form.sun" placeholder="周日关机时间" />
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
    Terminal_close,
} from '../../../../types/interfaceType';
import { axiosPost } from '../../../../utils/request';

const { proxy } = getCurrentInstance() as any
let showdrawer = ref(false)
let form = ref<Terminal_close>({})
let terminalId = ref<number>(0)

const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

const getcloseTime = async () => {
    let info = await axiosPost("/terminal/findclose", { terminalId: terminalId.value })
    if (info.code == 0) {
        form.value = info.response || {}
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}



const onSubmitrole = async () => {
    form.value.terminalId = terminalId.value
    let info = await axiosPost( "/terminal/updateclose", form.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        showdrawer.value = false;
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}



// 打开弹窗
const openDialog = (terminalIds: number) => {
    terminalId.value = terminalIds
    showdrawer.value = true;
    getcloseTime()
};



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
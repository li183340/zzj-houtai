<template>
    <el-dialog @close="close" v-model="showdrawer" title="添加" :width="themeConfig.dialogWidth">

        <el-form :model="form" label-width="auto">
            <el-row :gutter="25">
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="问题序号" :rules="[{ required: true, message: '必填' }]">
                        <el-input-number v-model="form.serial" :min="1" :max="30" controls-position="right"
                            size="large" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="问题类型" :rules="[{ required: true, message: '必填' }]">
                        <el-radio-group v-model="form.type">
                            <el-radio :label="0">选择题</el-radio>
                            <el-radio :label="1">问答题</el-radio>
                        </el-radio-group>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                    <el-form-item label="选择类型" v-if="form.type == 0">
                        <el-radio-group v-model="form.Multiple">
                            <el-radio :label="0">单选</el-radio>
                            <el-radio :label="1">多选</el-radio>
                        </el-radio-group>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                    <el-form-item label="问题内容">
                        <el-input v-model="form.problem" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                    <el-form-item label="问题选项" v-if="form.type == 0">
                        <div class="select">
                            <div v-for="(item, index) in options" :key="index">
                                <el-input v-model="item.option" placeholder="选项内容" />
                            </div>
                            <div>
                                <el-button type="primary" @click="addselect" style="margin:10px 5px">添加选项</el-button>
                                <el-button type="danger" @click="delselect" style="margin:10px 5px" v-if="options.length">减少选项</el-button>
                            </div>
                        </div>
                    </el-form-item>
                </el-col>
                
            </el-row>
        </el-form>
        <template #footer>
            <span class="dialog-footer">
                <el-button type="primary" @click="onSubmit">添加</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    watchEffect,
    ref,
} from 'vue';

import {
    Options,
    Question,
} from '/@/types/interfaceType';

import { axiosPost } from '/@/utils/request';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';

const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)
const { proxy }: any = getCurrentInstance()
const props = defineProps(['questionItem', "showdrawer"])
const emit = defineEmits(['close'])


let form = ref<Question>({})
let options = ref<Options[]>([])
let showdrawer = ref(false)


function addselect() {
    options.value.push({  option: "" })
}

function delselect() {
    options.value.splice(options.value.length - 1, 1)
}


const onSubmit = async () => {
    form.value.option = options.value
    let info = await axiosPost('/question/createQuestion', form.value)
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
    form.value = props.questionItem
    showdrawer.value = props.showdrawer
})

</script>
<style scoped></style>
<template>
    <el-dialog @close="close" v-model="showdrawerAnswer" title="答题汇总" :width="themeConfig.dialogWidth">
        <Table :data="tableData" :column="columns">
            <template #selectName="scope">
                <p>{{ scope.row.options.join('，') }}</p>
            </template>
        </Table>
    </el-dialog>
</template>

<script setup lang="ts">
import {
    getCurrentInstance,
    watchEffect,
    ref,
} from 'vue';
import { Answer } from '/@/types/interfaceType';
import { axiosPost } from '/@/utils/request';

import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';

const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)
const { proxy }: any = getCurrentInstance()
const props = defineProps(["showdrawerAnswer"])
const emit = defineEmits(['close'])

let showdrawerAnswer = ref(false)
let tableData = ref<Answer[]>([])
let columns = ref<any>([
    {
        label: "病人姓名",
        prop: 'patient_name',
        width:120
    },
    {
        label: "问题",
        prop: 'problem',
    },
    {
        label: '回答选项',
        prop: "selectName",
    },
    {
        label: '回答内容',
        prop: "replied",
    },

])


const get = async () => {
    let info = await axiosPost('/question/findAllAnswer', {})
    if (info.code == 0) {
        tableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

function close() {
    emit('close')
}

watchEffect(() => {
    console.log(11111)
    showdrawerAnswer.value = props.showdrawerAnswer
    get()
})

</script>

<style scoped>
.breadcrumb {
    height: 100px;
}
</style>
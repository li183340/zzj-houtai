<template>
    <el-dialog @close="close" v-model="showdrawerLevel" title="权限标识" :width="themeConfig.dialogWidth"
        :close-on-click-modal="false" :append-to-body="true">
        <template #header>
				<span class="dialog-footer">
                    <el-button type="success" @click="drawer = true" >添加</el-button>
				</span>
			</template>
        <div>
           
            <div>
                <Table :data="tableData" :column="columns">
                    <template #operate="scope">
                        <el-button link type="primary"  @click="del(scope.row.id)">删除</el-button>
                    </template>
                </Table>
            </div>
        </div>
        <el-dialog v-model="drawer" title="添加权限标识" :width="themeConfig.dialogWidth" :append-to-body="true">
            <div class="add">
                <el-form :model="level" label-width="80px" >
                    <el-row :gutter="35">
                        <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                            <el-form-item label="标识名称" :rules="[{ required: true, message: '必填' }]">
                                <el-input v-model="level.levelName" placeholder="标识名称" />
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                            <el-form-item label="标识级别" :rules="[{ required: true, message: '必填' }]">
                                <el-input v-model="level.level" placeholder="标识级别" />
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
            </div>
            <template #footer>
				<span class="dialog-footer">
					<el-button type="primary" @click="onSubmitrole" >确认</el-button>
				</span>
			</template>
        </el-dialog>
    </el-dialog>
</template>
<script setup lang="ts">
import { ref, getCurrentInstance, watchEffect, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { Edit } from '@element-plus/icons-vue';
import {
    axiosPost,
} from '../../../../utils/request';
import { useThemeConfig } from '/@/stores/themeConfig';
import {  Level } from '../../../../types/interfaceType';

const { proxy }: any = getCurrentInstance()
const emit = defineEmits(['close'])
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)
let showdrawerLevel = ref(false)
let tableData = ref<Level[]>([])
let user = ref(proxy.$getSession('user'))
let columns = ref<any>([
    {
        label: "标识名称",
        prop: 'levelName',
    },

    {
        label: "标识级别",
        prop: 'level',
    },

    {
        label: '操作',
        prop: "operate",
        fixed: "right",
        width: 100
    },

])
let drawer = ref(false)
let level = ref<Level>({})

// 打开弹窗
const openDialog = () => {
	
    showdrawerLevel.value = true
};


const get = async () => {

    let info = await axiosPost('/menu/getLevel', { level: user.value.level })
    if (info.code == 0) {
        tableData.value = info.response
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}


const onSubmitrole = async () => {
    let info = await axiosPost('/menu/setLevel', level.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        drawer.value = false
        get()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const del = async (id: number) => {

    const info = await axiosPost('/menu/removeLevel', { id: id })
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        drawer.value = false
        get()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

function close() {
    emit('close')
}



onMounted(() => {
    get()
})

defineExpose({
	openDialog,
});
</script>
<style scoped>
.header {
    margin: 10px 0;
}
</style>
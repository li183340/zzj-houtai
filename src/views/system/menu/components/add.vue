<template>
	<div class="system-menu-dialog-container">
		<el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
			<el-form ref="menuDialogFormRef" :model="ruleForm"  label-width="80px">
				<el-row :gutter="35">
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<el-form-item label="上级菜单">
                            <el-select v-model="ruleForm.parent" placeholder="请选择上级菜单">
                                <el-option :value="item.id" :label="item.meta.title" v-for="(item, index) in state.menuData"
                                    :key="index" />
                            </el-select>
						</el-form-item>
                       
					</el-col>
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<el-form-item label="菜单类型">
							<el-radio-group v-model="ruleForm.type">
								<el-radio label="menu" value='0'>菜单</el-radio>
								<el-radio label="btn" value='1'>按钮</el-radio>
							</el-radio-group>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="菜单名称">
							<el-input v-model="ruleForm.meta.title"  clearable></el-input>
						</el-form-item>
					</el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
							
                            <el-form-item label="权限标识" :rules="[{ required: true, message: '必填' }]">
                            <el-select v-model="ruleForm.level" placeholder="选择权限标识">
                                <el-option v-for="(item,index) in levelList" :key="index" :value="item.level" :label="item.levelName" />
                            </el-select>
                        </el-form-item>
						</el-col>
                    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
							<el-form-item label="菜单图标">
								<IconSelector placeholder="请输入菜单图标" v-model="ruleForm.meta.icon" />
							</el-form-item>
						</el-col>
					<template v-if="ruleForm.type === '1'">
						<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
							<el-form-item label="路由名称">
								<el-input v-model="ruleForm.name" placeholder="路由中的 name 值" clearable></el-input>
							</el-form-item>
						</el-col>
						<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
							<el-form-item label="路由路径">
								<el-input v-model="ruleForm.path" placeholder="路由中的 path 值" clearable></el-input>
							</el-form-item>
						</el-col>
						
						
						<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
							<el-form-item label="组件路径">
								<el-input v-model="ruleForm.component" placeholder="组件路径" clearable></el-input>
							</el-form-item>
						</el-col>
						
						
					</template>
					
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="菜单排序">
							<el-input-number v-model="ruleForm.sort" controls-position="right" placeholder="请输入排序" class="w100" />
						</el-form-item>
					</el-col>
					<template v-if="ruleForm.type === '1'">
						<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
							<el-form-item label="是否隐藏">
								<el-radio-group v-model="ruleForm.meta.isHide">
									<el-radio :label="true">隐藏</el-radio>
									<el-radio :label="false">不隐藏</el-radio>
								</el-radio-group>
							</el-form-item>
						</el-col>
						<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
							<el-form-item label="页面缓存">
								<el-radio-group v-model="ruleForm.meta.isKeepAlive">
									<el-radio :label="true">缓存</el-radio>
									<el-radio :label="false">不缓存</el-radio>
								</el-radio-group>
							</el-form-item>
						</el-col>
						<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
							<el-form-item label="是否固定">
								<el-radio-group v-model="ruleForm.meta.isAffix">
									<el-radio :label="true">固定</el-radio>
									<el-radio :label="false">不固定</el-radio>
								</el-radio-group>
							</el-form-item>
						</el-col>
						
					</template>
				</el-row>
			</el-form>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="onCancel" >取 消</el-button>
					<el-button type="primary" @click="onSubmit" >{{ state.dialog.submitTxt }}</el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>

<script setup lang="ts" name="systemMenuDialog">
import { defineAsyncComponent, reactive, onMounted, ref,getCurrentInstance, nextTick } from 'vue';

import { axiosPost } from '/@/utils/request';
import { Level, Menu } from '/@/types/interfaceType';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';


const storesThemeConfig = useThemeConfig();
const { themeConfig } = storeToRefs(storesThemeConfig);


// 定义子组件向父组件传值/事件
const emit = defineEmits(['refresh']);

// 引入组件
const IconSelector = defineAsyncComponent(() => import('/@/components/iconSelector/index.vue'));


const { proxy } = getCurrentInstance() as any

// 定义变量内容
const menuDialogFormRef = ref();
const state = reactive({
	// 参数请参考 `/src/router/route.ts` 中的 `dynamicRoutes` 路由菜单格式
	menuData: [] as Menu[], // 上级菜单数据
	dialog: {
		isShowDialog: false,
		type: '',
		title: '',
		submitTxt: '',
	},
});
let ruleForm = ref<Menu>({meta:{}})
let levelList = ref<Level[]>([])
    let user = ref(proxy.$getSession('user'))

// 打开弹窗
const openDialog = (type: string, row: Menu[] ,item:Menu) => {
	if (type === 'edit') {
		// 模拟数据，实际请走接口
		ruleForm.value = item;
		state.dialog.title = '修改菜单';
		state.dialog.submitTxt = '修 改';
	} else {
		state.dialog.title = '新增菜单';
		state.dialog.submitTxt = '新 增';
		// 清空表单，此项需加表单验证才能使用
		ruleForm.value = {meta:{}}
	}
    state.menuData = row
	state.dialog.type = type;
	state.dialog.isShowDialog = true;
};
// 关闭弹窗
const closeDialog = () => {
	state.dialog.isShowDialog = false;
};

// 取消
const onCancel = () => {
	closeDialog();
};
// 提交
const onSubmit = async () => {
    let info = await axiosPost( ruleForm.value.id?"/menu/update":"/menu/create", ruleForm.value)
    if (info.code == 0) {
        proxy.$notify({message:info.response,type:"success"})
        closeDialog(); // 关闭弹窗
	    emit('refresh');
    } else {
        proxy.$notify({message:info.response,type:"error"})
    }
	
};


const getLevel = async () => {

    let info = await axiosPost('/menu/getLevel', { level: user.value.level })
    if (info.code == 0) {
        levelList.value = info.response
    } else {
        proxy.$notify({message:info.response,type:"error"})
    }
}

// 页面加载时
onMounted(() => {
    getLevel()
});

// 暴露变量
defineExpose({
	openDialog,
});
</script>

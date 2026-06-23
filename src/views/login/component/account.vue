<template>
	<el-form size="large" class="login-content-form">
		<el-form-item class="login-animation1">
			<el-input text :placeholder="$t('message.account.accountPlaceholder1')" v-model="state.ruleForm.userName" clearable autocomplete="off" @keyup="keyup">
				<template #prefix>
					<el-icon class="el-input__icon"><ele-User /></el-icon>
				</template>
			</el-input>
		</el-form-item>
		<el-form-item class="login-animation2">
			<el-input
				:type="state.isShowPassword ? 'text' : 'password'"
				:placeholder="$t('message.account.accountPlaceholder2')"
				v-model="state.ruleForm.password"
				autocomplete="off"
				@keyup="keyup"
			>
				<template #prefix>
					<el-icon class="el-input__icon"><ele-Unlock /></el-icon>
				</template>
				<template #suffix>
					<i
						class="iconfont el-input__icon login-content-password"
						:class="state.isShowPassword ? 'icon-yincangmima' : 'icon-xianshimima'"
						@click="state.isShowPassword = !state.isShowPassword"
					>
					</i>
				</template>
			</el-input>
			<span class="forgot"><el-checkbox v-model="checked1" label="记住密码" size="large" /></span>
		</el-form-item>
		<el-form-item class="login-animation3">
			<el-col :span="12">
				<el-input
					text
					maxlength="4"
					:placeholder="$t('message.account.accountPlaceholder3')"
					v-model="state.ruleForm.code"
					clearable
					autocomplete="off"
					@keyup="keyup"
				>
				
				</el-input>
			</el-col>
			<el-col :span="1"></el-col>
			<el-col :span="6">
								<div @click="getCode()" v-html="codeUrl"></div>
			</el-col>
		</el-form-item>
		<el-form-item class="login-animation4">
			<el-button type="primary" class="login-content-submit" round v-waves @click="onSignIn" :loading="state.loading.signIn">
				<span>{{ $t('message.account.accountBtnText') }}</span>
			</el-button>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts" name="loginAccount">
import { reactive, computed,ref,onMounted,getCurrentInstance } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { useI18n } from 'vue-i18n';
import Cookies from 'js-cookie';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';
import { initBackEndControlRoutes } from '/@/router/backEnd';
import { Session } from '/@/utils/storage';
import { formatAxis } from '/@/utils/formatTime';
import { NextLoading } from '/@/utils/loading';
import { axiosPost } from '/@/utils/request';
// 定义变量内容

const {proxy}:any = getCurrentInstance()
const { t } = useI18n();
const storesThemeConfig = useThemeConfig();
const { themeConfig } = storeToRefs(storesThemeConfig);
const route = useRoute();
const router = useRouter();
const state = reactive({
	isShowPassword: false,
	ruleForm: {
		userName: Cookies.get("username"),
		password: Cookies.get("password"),
		code: '',
		keyCode:''
	},
	loading: {
		signIn: false,
	},
});
let keyCode = ref('')
let codeUrl = ref('')
let checked1 = ref(Cookies.get("checked1") ? true : false)
// 时间获取
const currentTime = computed(() => {
	return formatAxis(new Date());
});

const keyup = (e: { keyCode: string | number }) => {
	if (e.keyCode == 13) {
		onSignIn()
	}
}
// 登录
const onSignIn = async () => {

	let info = await axiosPost('/user/login', state.ruleForm)
	if (info.code == 0) {
		sessionStorage.setItem("token", info.response.token)
		proxy.$setSession('user', info.response.user)

		if (checked1.value) {
			Cookies.set("username", state.ruleForm.userName, { expires: 1 });
			Cookies.set("password", state.ruleForm.password, { expires: 1 });
			Cookies.set('checked1', checked1.value, { expires: 1 })
		} else {
			Cookies.remove("username");
			Cookies.remove("password");
			Cookies.remove("checked1")
		}
		// 执行完 initBackEndControlRoutes，再执行 signInSuccess
		const isNoPower = await initBackEndControlRoutes(info.response.user.roleId);

		signInSuccess();
	} else {
		getCode()
		ElMessage.warning(`${info.response}`);
	}
	
	
};
// 登录成功后的跳转
const signInSuccess = async () => {

		// 初始化登录成功时间问候语
		let currentTimeInfo = currentTime.value;
		// 登录成功，跳到转首页
		// 如果是复制粘贴的路径，非首页/登录页，那么登录成功后重定向到对应的路径中
		if (route.query?.redirect) {
			router.push({
				path: <string>route.query?.redirect,
				query: Object.keys(<string>route.query?.params).length > 0 ? JSON.parse(<string>route.query?.params) : '',
			});
		} else {
			router.push('/home');
		}
		// 登录成功提示
		const signInText = t('message.signInText');
		ElMessage.success(`${currentTimeInfo}，${signInText}`);
		// 添加 loading，防止第一次进入界面时出现短暂空白
		// NextLoading.start();
	state.loading.signIn = false;
};

const getCode = async () => {
	keyCode.value = new Date().getTime().toString()
	let info = await axiosPost('/user/code', {keyCode:keyCode.value})
	state.ruleForm.keyCode = keyCode.value
	codeUrl.value = info.response
}

onMounted(()=>{
	getCode()
})
</script>

<style scoped lang="scss">
.login-content-form {
	margin-top: 20px;
	@for $i from 1 through 4 {
		.login-animation#{$i} {
			opacity: 0;
			animation-name: error-num;
			animation-duration: 0.5s;
			animation-fill-mode: forwards;
			animation-delay: calc($i/10) + s;
		}
	}
	.login-content-password {
		display: inline-block;
		width: 20px;
		cursor: pointer;
		&:hover {
			color: #909399;
		}
	}
	.login-content-code {
		width: 100%;
		padding: 0;
		font-weight: bold;
		letter-spacing: 5px;
	}
	.login-content-submit {
		width: 100%;
		letter-spacing: 2px;
		font-weight: 300;
		margin-top: 15px;
	}
}
</style>

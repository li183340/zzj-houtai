<template>
	<div class="login-scan-container">
		<div class="login-scan-container-icon">
			<el-button class="mb10" type="success" @click="donwload">下载客户端</el-button>
			<el-button class="mb10"  type="success" @click="donwloadyh">下载银海控件</el-button>
			<el-button class="mb10"  type="success" @click="donwloadsc">下载操作手册</el-button>
		</div>
	</div>
</template>

<script setup lang="ts" name="loginScan">
import { ref, onMounted, getCurrentInstance, onUnmounted, computed } from 'vue';
import vQrcode from "vue-qr/src/packages/vue-qr.vue";
import { axiosGet, axiosPost } from '../../../utils/request';
import { useRoute, useRouter } from 'vue-router';
import { NextLoading } from '../../../utils/loading'
import stringRandom from 'string-random'
import { formatAxis } from '/@/utils/formatTime';
import { useI18n } from 'vue-i18n';
import { useThemeConfig } from '/@/stores/themeConfig';
import { storeToRefs } from 'pinia';

// 定义变量内容
const qrcodeRef = ref<string>();
const { proxy }: any = getCurrentInstance()
const router = useRouter();
const route = useRoute()
let timer = ref<any>(null)
let show = ref(false)
let key = ref('')
const { t } = useI18n();
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)

const donwload = () => {
	const a = document.createElement('a');
	const url = `${themeConfig.value.fileUrl}/自助机后台客户端.msi`
	a.href = url;
	document.body.appendChild(a);
	a.click();
	a.remove();
	window.URL.revokeObjectURL(url);

}

const donwloadyh = () => {
	const a = document.createElement('a');
	const url = `${themeConfig.value.fileUrl}/久远银海医保安全控件.exe`
	a.href = url;
	document.body.appendChild(a);
	a.click();
	a.remove();
	window.URL.revokeObjectURL(url);

}

const donwloadsc = () => {
	const a = document.createElement('a');
	const url = `${themeConfig.value.fileUrl}/自助机后台使用手册.docx`
	a.href = url;
	document.body.appendChild(a);
	a.click();
	a.remove();
	window.URL.revokeObjectURL(url);
}

// 页面加载时
onMounted(() => {
});
onUnmounted(() => {
	clearInterval(timer.value)
})
</script>

<style scoped lang="scss">
.login-scan-container {
	padding: 0 ;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	position: relative;

	.login-scan-container-icon {
		
		display: flex;
		flex-wrap: wrap;
		margin: 10px;


	}

	.shadow {
		position: absolute;
		width: 200px;
		height: 200px;
		background: rgba(0, 0, 0, 0.7);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		top: 0;

		p {
			color: #fff;
			font-weight: 600;
			font-size: 18px;
			margin: 10px 0
		}
	}
}
</style>

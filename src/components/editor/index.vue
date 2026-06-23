<template>
	<div class="editor-container">
		<el-upload class="upload-demo" method="post" :action="themeConfig.Url + '/upload/file'" :headers="{ Authorization: token }"
			:on-success="handleAvatarSuccess" style="display:none" @on-error="handleAvatarError"
			:before-upload="beforeUpload" :data="{ dirName: props.dirName }">
			<el-button type="primary" :id="props.uploadIdName">Click to upload</el-button>
		</el-upload>
		<Toolbar :editor="editorRef" :mode="mode" />
		<Editor :mode="mode" :defaultConfig="state.editorConfig" :style="{ height }" v-model="state.editorVal"
			@onCreated="handleCreated" @onChange="handleChange" />
	</div>
</template>

<script setup lang="ts" name="wngEditor">
// https://www.wangeditor.com/v5/for-frame.html#vue3
import '@wangeditor/editor/dist/css/style.css';
import { reactive, shallowRef, watch, onBeforeUnmount, ref, getCurrentInstance } from 'vue';
import * as imageConversion from 'image-conversion';
import { IDomEditor } from '@wangeditor/editor';
import { Toolbar, Editor } from '@wangeditor/editor-for-vue';
import { useThemeConfig } from '/@/stores/themeConfig';
import { storeToRefs } from 'pinia';

const storesThemeConfig = useThemeConfig();
const { themeConfig } = storeToRefs(storesThemeConfig);

let token = ref(sessionStorage.getItem('token'))
const { proxy }: any = getCurrentInstance()

// 定义父组件传过来的值
const props = defineProps({
	// 是否禁用
	disable: {
		type: Boolean,
		default: () => false,
	},
	// 内容框默认 placeholder
	placeholder: {
		type: String,
		default: () => '请输入内容...',
	},
	// https://www.wangeditor.com/v5/getting-started.html#mode-%E6%A8%A1%E5%BC%8F
	// 模式，可选 <default|simple>，默认 default
	mode: {
		type: String,
		default: () => 'default',
	},
	// 高度
	height: {
		type: String,
		default: () => '310px',
	},
	// 双向绑定，用于获取 editor.getHtml()
	getHtml: String,
	// 双向绑定，用于获取 editor.getText()
	getText: String,
	uploadIdName: String,
	imgUrl: String,
	dirName: String
});

// 定义子组件向父组件传值/事件
const emit = defineEmits(['update:getHtml', 'update:getText']);

// 定义变量内容
const editorRef = shallowRef();
const state = reactive({
	editorConfig: <any>{
		placeholder: props.placeholder,
		MENU_CONF: {}
	},
	editorVal: props.getHtml,
});

// 编辑器回调函数
const handleCreated = (editor: IDomEditor) => {
	editorRef.value = editor;
};
// 编辑器内容改变时
const handleChange = (editor: IDomEditor) => {
	emit('update:getHtml', editor.getHtml());
	// emit('update:getText', editor.getText());
};


state.editorConfig.MENU_CONF['uploadImage'] = {

	customBrowseAndUpload(insertFn: object) {
		// res 即服务端的返回结果

		let btn: Element | null = document.querySelector(`#${props.uploadIdName}`)
		if (btn instanceof HTMLElement) btn.click()

		return;
	},
}
const beforeUpload = (file: any) => {
	const allowedTypes = ["image/jpeg", "image/gif"];
	if (!allowedTypes.includes(file.type)) {
		proxy.$notify({
			message: "上传图片只能是 JPG/GIF 格式!",
			type: "error"
		});
		return false;
	}
	if (file.type == "image/gif") {
		return file
	} else {
		const isLt2M = file.size / 1024 < 150;

		return new Promise((resolve) => {
			// 小于150kb 不压缩
			if (isLt2M) {
				resolve(file)
			}
			imageConversion.compressAccurately(file, 150).then((res: any) => {
				resolve(res);
			});

		});
	}




}

const handleAvatarSuccess = (res: any) => {
	let info = proxy.$decrypt(res)
	if (res.code == 0) {
		let img = `<img src="${themeConfig.value.fileUrl + info.response}"/>`
		editorRef.value.dangerouslyInsertHtml(img)
	} else {
		proxy.$notify({ message: info.response, type: 'warning' })
	}

}
const handleAvatarError = (res: any) => {
	let info = proxy.$decrypt(res)
	proxy.$notify({ message: info.response, type: 'warning' })
}

// 页面销毁时
onBeforeUnmount(() => {
	const editor = editorRef.value;
	if (editor == null) return;
	editor.destroy();
});
// 监听是否禁用改变
// https://gitee.com/lyt-top/vue-next-admin/issues/I4LM7I
watch(
	() => props.disable,
	(bool) => {
		const editor = editorRef.value;
		if (editor == null) return;
		bool ? editor.disable() : editor.enable();
	},
	{
		deep: true,
	}
);
// 监听双向绑定值改变，用于回显
watch(
	() => props.getHtml,
	(val) => {
		state.editorVal = val;
	},
	{
		deep: true,
	}
);
</script>

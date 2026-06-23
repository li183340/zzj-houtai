<template>
    <div>
        <el-upload class="upload-demo" method="post" :action="themeConfig.Url + '/upload/file'" :headers="{ Authorization: token }"
            :on-success="handleAvatarSuccess" style="display:none" @on-error="handleAvatarError"
            :before-upload="beforeUpload" :data="props.dirName">
            <el-button type="primary" :id="props.uploadIdName">Click to upload</el-button>
        </el-upload>
        <div style="border: 1px solid #ccc">
            <Toolbar style="border-bottom: 1px solid #ccc" :editor="editorRef" :defaultConfig="toolbarConfig"
                mode="default" />
            <Editor :style="{ height: props.height, 'overflow-y': 'auto' }" v-model="props.text"
                :defaultConfig="editorConfig" mode="default" @onCreated="handleCreated" @onChange="change" />
        </div>
    </div>
</template>
<script setup lang="ts">
import {
    getCurrentInstance,
    ref,
    watchEffect,
} from 'vue';
import * as imageConversion from 'image-conversion';

import {
    Editor,
    Toolbar,
} from '@wangeditor/editor-for-vue';
import { useThemeConfig } from '/@/stores/themeConfig';
import { storeToRefs } from 'pinia';
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)
const { proxy }: any = getCurrentInstance()
const emit = defineEmits(['changeText'])
const props = defineProps(["text", 'height', 'imgUrl', 'dirName', 'uploadIdName']);
let token = ref(sessionStorage.getItem('token'))
let editorRef = ref()
const toolbarConfig = {
    toolbarKeys: [
        'bold', // 加粗
        'italic', // 斜体
        'through', // 删除线
        'underline', // 下划线
        'bulletedList', // 无序列表
        'numberedList', // 有序列表
        'color', // 文字颜色
        'fontSize', // 字体大小
        'lineHeight', // 行高
        'delIndent', // 缩进
        'indent', // 增进
        'deleteImage',//删除图片
        'divider', // 分割线
        'justifyCenter', // 居中对齐
        'justifyJustify', // 两端对齐
        'justifyLeft', // 左对齐
        'justifyRight', // 右对齐
        'uploadImage', // 上传图片
        'undo', // 撤销
        'redo', // 重做
        'clearStyle', // 清除格式
    ],
    excludeKeys: [
        'bgColor', // 背景色
        'blockquote', // 引用
        'codeBlock', // 代码段
        'emotion', // 表情
        'fontFamily', // 字体
        'headerSelect' // 标题
    ]
}
const editorConfig: any = { placeholder: '请输入内容...', MENU_CONF: {} }
editorConfig.MENU_CONF['uploadImage'] = {

    customBrowseAndUpload(insertFn: object) {
        // res 即服务端的返回结果

        let btn: Element | null = document.querySelector(`#${props.uploadIdName}`)
        if (btn instanceof HTMLElement) btn.click()

        return;
    },
}

const beforeUpload = (file: any) => {
    if (file.type === "image/png") {
        return file
    } else {
        const _that = this
        const isJpgOrPng =
            file.type === "image/jpeg";
        const isLt2M = file.size / 1024 < 200;
        if (!isJpgOrPng) {
            proxy.$notify({ message: "上传图片只能是 JPG 格式!", type: "error" });
            return false;
        }
        return new Promise((resolve) => {
            // 小于200kb 不压缩
            if (isLt2M) {
                resolve(file)
            }

            imageConversion.compressAccurately(file, 200).then((res:any) => {
                resolve(res);
            });

        });
    }

}

const handleAvatarSuccess = (res: any) => {
    let info = proxy.$decrypt(res)
    if (res.code == 0) {
        let img = `<img src="${themeConfig.value.fileUrl + info.response}"/>`
        let a = editorRef.value.getHtml()
        editorRef.value.setHtml(a + img)
    } else {
        proxy.$notify({ message: info.response, type: 'warning' })
    }

}
const handleAvatarError = (res: any) => {
    let info = proxy.$decrypt(res)
    proxy.$notify({ message: info.response, type: 'warning' })
}

const change = () => {
    let text = editorRef.value.getHtml()
    emit('changeText', text)
}
const handleCreated = (editor: string) => {
    editorRef.value = editor
}

</script>
<style scoped></style>
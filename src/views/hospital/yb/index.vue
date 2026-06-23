<template>
    <div>
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-date-picker @change="getlogs" style="width: 520px;" v-model="times" type="datetimerange"
                        range-separator="To" start-placeholder="开始时间" end-placeholder="结束时间" />
                </div>

                <el-card shadow="hover" class="mb20">

                    <el-scrollbar max-height="600px" @scroll="scroll">
                        <div class="logwarp">
                            <el-text class="mx-1 " v-for="(item, index) in log" :key="index">
                                {{ item.create_time }}：{{ item.logs }}<br />
                            </el-text>
                        </div>
                    </el-scrollbar>

                </el-card>

            </el-card>

        </div>




    </div>
</template>

<script setup lang="ts">
import {
    getCurrentInstance,
    onMounted,
    ref,
    watchEffect,
} from 'vue';
import moment from 'moment'
import vDetail from './components/detail.vue'
import { Search } from '@element-plus/icons-vue';

import { axiosPost } from '/@/utils/request';
import { start } from 'nprogress';

const { proxy }: any = getCurrentInstance()


let selectSearch = ref('')
let inputSearch = ref('')


let times = ref([new Date(moment().format('YYYY-MM-DD') + ' 00:00:00'), new Date(moment().format('YYYY-MM-DD') + ' 23:59:59')])


let logPage = ref({ page: 1, pageSize: 40 });
let log = ref<any[]>([]);


const scroll = (val: any) => {
    if (Number(document.querySelector('.logwarp')?.scrollHeight) - 310 < val.scrollTop) {
        getlogs(true)
    }
}

const getlogs = async (isScroll = false) => {
	isScroll ? (logPage.value.page = logPage.value.page + 1) : ''

    let params = {
        startTime: times.value.length ? moment(times.value[0]).format('YYYY-MM-DD') + ' 00:00:00' : null,
        endTime: times.value.length ? moment(times.value[1]).format('YYYY-MM-DD') + ' 23:59:59' : null,
        page: logPage.value.page,
        pageSize: logPage.value.pageSize,
    };
    const info = await axiosPost('/terminal/findAllLogs', params);
    if (info.code == 0) {
        if (log.value.length < info.response.total) {
            log.value = [...log.value, ...info.response.logs];
        } else {
            isScroll ? (logPage.value.page = logPage.value.page - 1) : '';
        }
    } else {
        proxy.$notify({ message: info.response, type: 'error' });
    }
}





onMounted(() => {
    getlogs()
})


</script>

<style scoped></style>
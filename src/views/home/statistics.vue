<template>
    <div>
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-date-picker @change="get" style="width: 520px;" v-model="times" type="datetimerange"
                        range-separator="To" start-placeholder="开始时间" end-placeholder="结束时间" />
                </div>
                <div class="system-menu-search mb15">
                    <el-button type="success" class="ml10" @click="excel">
                        导出EXCEL
                    </el-button>
                </div>
                <el-table :data="tableData" :border="true" style="width: 100%;" row-key="NO">
                    <el-table-column type="expand">
                        <template #default="props">
                            <el-table :data="props.row.nameCounts" :border="true" size="small"
                                style="width: 80%; margin: 0 auto;">
                                <el-table-column label="功能" prop="name" />
                                <el-table-column label="点击数据" prop="num" />
                            </el-table>
                        </template>
                    </el-table-column>
                    <el-table-column v-for="col in columns" :key="col.prop || col.type" v-bind="col" />
                </el-table>
            </el-card>
        </div>
    </div>
</template>
<script lang="ts" setup>
import moment from 'moment';
import { onMounted, ref, getCurrentInstance } from 'vue';
import { axiosPost } from '/@/utils/request';

const { proxy } = getCurrentInstance() as any;
let tableData: any = ref([])
let columns = ref<any>([

    {
        label: "终端编号",
        prop: 'NO',
        width: 120
    },
    {
        label: "位置",
        prop: 'address',
        width: 120

    },

    {
        label: "打印数据",
        prop: 'printCount',

    },

    {
        label: "点击数据",
        prop: 'statisticCount',

    },

    {
        label: "挂号数据",
        prop: 'guahaoCount',
    },
    {
        label: "门诊缴费数据",
        prop: "mzjfCount"
    },
    {
        label: "住院预交数据",
        prop: 'zyyjCount',
    }])
let times = ref([])


const get = async () => {
    if (!times.value[0] || !times.value[1]) {
        proxy.$message.error('请选择时间范围');
        return;
    }
    const info = await axiosPost('/statistics/terminalCount', {
        startTime: new Date(moment(times.value[0]).format('YYYY-MM-DD') + ' 00:00:00'),
        endTime: new Date(moment(times.value[1]).format('YYYY-MM-DD') + ' 23:59:59')
    });
    if (info.code == 0) {
        tableData.value = info.response;
    } else {
        tableData.value = [];
    }
}


const excel = () => {
    if (tableData.value.length <= 0) {
        proxy.$message.error('暂无数据');
        return;
    }
    // 构建导出数据，主表行+明细行
    let exportData: any[] = [];
    tableData.value.forEach((item: any) => {
        // 主表行
        exportData.push({
            '终端编号': item.NO,
            '位置': item.address,
            '打印数据': item.printCount,
            '点击数据': item.statisticCount,
            '挂号数据': item.guahaoCount,
            '门诊缴费数据': item.mzjfCount,
            '住院预交数据': item.zyyjCount,
            '功能': '', // 明细列
            '点击数据(明细)': ''
        });
        // 明细行
        if (Array.isArray(item.nameCounts)) {
            item.nameCounts.forEach((detail: any) => {
                exportData.push({
                    '终端编号': '', // 空，表示明细
                    '位置': '',
                    '打印数据': '',
                    '点击数据': '',
                    '挂号数据': '',
                    '门诊缴费数据': '',
                    '住院预交数据': '',
                    '功能': detail.name,
                    '点击数据(明细)': detail.num
                });
            });
        }
    });
    // 构建 HTML 表格并触发 Excel 下载
    const headers = [
        '终端编号',
        '位置',
        '打印数据',
        '点击数据',
        '挂号数据',
        '门诊缴费数据',
        '住院预交数据',
        '功能',
        '点击数据(明细)'
    ];
    const theadHtml = `<thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>`;
    const tbodyHtml = `<tbody>${exportData
        .map(row => `<tr>${headers
            .map(h => {
                const cell = (row[h] ?? '') + '';
                const escaped = cell
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/\"/g, '&quot;')
                    .replace(/'/g, '&#39;');
                return `<td>${escaped}</td>`;
            })
            .join('')}</tr>`)
        .join('')}</tbody>`;
    const tableHtml = `<table border="1" cellspacing="0" cellpadding="4">${theadHtml}${tbodyHtml}</table>`;
    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8" /></head><body>${tableHtml}</body></html>`;
    const blob = new Blob(['\ufeff' + html], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const fileName = `终端统计_${moment().format('YYYYMMDD_HHmmss')}.xls`;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
}


onMounted(() => {
});
</script>
<style lang="scss" scoped></style>
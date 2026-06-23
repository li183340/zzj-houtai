<template>
    <div>
        <div class="system-menu-container layout-pd">
            <el-card shadow="hover">
                <div class="system-menu-search mb15">
                    <el-date-picker @change="get" style="width: 520px;" v-model="times" type="datetimerange"
                        range-separator="To" start-placeholder="开始时间" end-placeholder="结束时间" />

                </div>
                <div class="system-menu-search mb15">
                    <el-input v-model="inputSearch" :placeholder="selectSearch" style="width: 360px;">
                        <template #prepend>
                            <el-select v-model="selectSearch" placeholder="搜索条件" style="width: 100px;">
                                <el-option label="病人姓名" value="patientName" />
                                <el-option label="病人Id" value="patientId" />
                                <el-option label="订单号" value="outTradeNo" />
                            </el-select>
                        </template>
                        <template #append>
                            <el-button :icon="Search" @click="get" />
                        </template>
                    </el-input>
                    <el-select v-model="params.status" @change="get" placeholder="订单状态" class="ml15"
                        style="width: 300px;">
                        <el-option :value="null" label="全部" />
                        <el-option :value="0" label="成功" />
                        <el-option :value="4" label="支付成功HIS失败" />
                        <el-option :value="2" label="已退款" />
                    </el-select>
                    <el-button type="success" class="ml10" @click="excel">
                        当前数据导出EXCEL
                    </el-button>
                </div>

                <Table :data="tableData" :column="columns" >
                    <template #fee="scope">
                        <p>{{ scope.row.Fee }}</p>
                    </template>
                    <template #status="scope">
                        <p>
                            <el-text class="mx-1">{{ scope.row.status == 10 ? '创建订单' : '' }}</el-text>
                            <el-text class="mx-1" type="success">{{ scope.row.status == 0 ? '成功' : '' }}</el-text>
                            <el-text class="mx-1" type="info">{{ scope.row.status == 2 ? '已退款' : '' }}</el-text>
                            <el-text class="mx-1" type="info">{{ scope.row.status == 3 ? '关单未支付' : '' }}</el-text>
                            <el-text class="mx-1" type="danger">{{ scope.row.status == 4 ? '支付成功HIS失败' : '' }}</el-text>
                            <el-text class="mx-1" type="info">{{ scope.row.status == 5 ? '请求HIS中' : '' }}</el-text>
                            <el-text class="mx-1" type="info">{{ scope.row.status == 6 ? '支付中' : '' }}</el-text>
                            <el-text class="mx-1" type="info">{{ scope.row.status == 7 ? '下单失败' : '' }}</el-text>
                            <el-text class="mx-1" type="warning">{{ scope.row.status == 8 ? '预结算成功' : '' }}</el-text>
                            <el-text class="mx-1" type="warning">{{ scope.row.status == 9 ? '未下单' : '' }}</el-text>
                        </p>

                    </template>
                    <template #operate="scope">
                        <el-button v-if="scope.row.outTradeNo" type="primary" size="small"
                            @click="detail(scope.row)">详情</el-button>
                    </template>
                </Table>
            </el-card>
            <v-detail v-if="showdrawer" :orderItem="orderItem" :showdrawer="showdrawer" @close="close"></v-detail>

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

const { proxy }: any = getCurrentInstance()


let selectSearch = ref('')
let inputSearch = ref('')

let tableData: any = ref([])
let columns = ref<any>([{
    label: "订单日期",
    prop: 'create_time',
},
{
    label: "病人姓名",
    prop: 'patientName',
},

{
    label: "病人卡号",
    prop: 'patientId',
},

{
    label: "金额(元)",
    prop: 'Fee',
},

{
    label: "订单号",
    prop: 'outTradeNo',
},
{
    label: "订单类型",
    prop: "typeName"
},
{
    label: "订单状态",
    prop: 'status',
},
{
    label: '操作',
    prop: "operate",
    fixed: "right",
    width: 120
}])
let times = ref([new Date(moment().format('YYYY-MM-DD') + ' 00:00:00'), new Date(moment().format('YYYY-MM-DD') + ' 23:59:59')])
let orderItem = ref<any>({})
let showdrawer = ref(false)
let params = ref<any>({
    patientName: null,
    patientId: null,
    outTradeNo: null,
    startTime: null,
    endTime: null,
    status: null,
   
})


const get = async () => {
    times.value = [new Date(moment(times.value[0]).format('YYYY-MM-DD') + ' 00:00:00'), new Date(moment(times.value[1]).format('YYYY-MM-DD') + ' 23:59:59')]
    params.value.startTime = times.value.length ? moment(times.value[0]).format('YYYY-MM-DD') + ' 00:00:00' : null
    params.value.endTime = times.value.length ? moment(times.value[1]).format('YYYY-MM-DD') + ' 23:59:59' : null
    if (selectSearch.value) {
        params.value[selectSearch.value] = inputSearch.value ? inputSearch.value : null
    }
    let info = await axiosPost('/order/zyyj', params.value)
    if (info.code == 0) {
        tableData.value = info.response
    } else {
        proxy.$elmessage({ message: info.response, type: 'error' })
    }
}

const changePage = (e: number) => {
    params.value.page = e
    get()
}
function detail(item: any) {
    orderItem.value = item
    showdrawer.value = true
}

function close() {
    showdrawer.value = false
    orderItem.value = {}
    get()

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
            'id': item.id,
            '病人名字': item.patientName,
            '病人id': item.patientId,
            '科室代码': item.deptCode,
            '科室名字': item.deptName,
            '就诊地址': item.deptAddress,
            '医生代码': item.doctorCode,
            '医生名字': item.doctorName,
            '单据号': item.visitId,
            '挂号日期': item.ghDate,
            '挂号时间': item.ghTime,
            '总金额': item.Fee,
            '医保金额': item.YBFee,
            '自费金额': (Number(item.Fee) - Number(item.YBFee)).toFixed(2),
            '预结算入参': item.hisYjsRequest,
            '预结算出参': item.hisYjsResponse,
            '结算入参': item.hisJsRequest,
            '结算出参': item.hisJsResponse,
            '医保预结算入参': item.hisYBYjsRequest,
            '医保预结算出参': item.hisYBYjsResponse,
            '医保结算入参': item.hisYBJsRequest,
            '医保结算出参': item.hisYBJsResponse,
            '订单号': `\t${item.outTradeNo}`,
            '订单类型': item.type == '1' ? '自费' : item.type == '2' ? '医保' : '医保+自费',
            '订单状态': item.status == 10 ? '创建订单' :
                item.status == 0 ? '成功' :
                    item.status == 2 ? '已退款' :
                        item.status == 3 ? '关单未支付' :
                            item.status == 4 ? '支付成功HIS失败' :
                                item.status == 5 ? '请求HIS中' :
                                    item.status == 6 ? '支付中' :
                                        item.status == 7 ? '下单失败' :
                                            item.status == 8 ? '锁号成功' :
                                                item.status == 9 ? '未下单' : '',
            '订单时间': item.create_time,
        });

    });
    // 构建 HTML 表格并触发 Excel 下载
    const headers = [
        'id',
        '病人名字',
        '病人id',
        '科室代码',
        '科室名字',
        '就诊地址',
        '医生代码',
        '医生名字',
        '单据号',
        '挂号日期',
        '挂号时间',
        '总金额',
        '医保金额',
        '自费金额',
        '预结算入参',
        '预结算出参',
        '结算入参',
        '结算出参',
        '医保预结算入参',
        '医保预结算出参',
        '医保结算入参',
        '医保结算出参',
        '订单号',
        '订单类型',
        '订单状态',
        '订单时间'
    ];
    const theadHtml = `<thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>`;
    const tbodyHtml = `<tbody>${exportData
        .map(row => `<tr>${headers
            .map(h => {
                const cell = (row[h] ?? '') + '';
                const textFields = ['订单号', 'id', '单据号', '病人id',];

                if (textFields.includes(h) && cell) {
                    // 添加单引号前缀，Excel会将其识别为文本
                    return `<td>'${cell.replace(/&/g, '&amp;')
                        .replace(/</g, '&lt;')
                        .replace(/>/g, '&gt;')
                        .replace(/\"/g, '&quot;')
                        .replace(/'/g, '&#39;')}</td>`;
                }

                // 其他字段正常处理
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
    const fileName = `住院预缴订单_${moment(times.value[0]).format('YYYY-MM-DD')}-${moment(times.value[1]).format('YYYY-MM-DD')}.xls`;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

}

onMounted(() => {
    get()
})


</script>

<style scoped></style>
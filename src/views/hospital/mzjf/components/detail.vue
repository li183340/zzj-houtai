<template>
    <el-dialog @close="close" v-model="showdrawer" title="订单详情" :width="themeConfig.dialogWidth" :append-to-body="true">
        <el-row :gutter="8">
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                <el-card shadow="never">
                    <h4>创建时间</h4>
                    <p>{{ orderItem.create_time }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                <el-card shadow="never">
                    <h4>病人Id</h4>
                    <p>{{ orderItem.patientId }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                <el-card shadow="never">
                    <h4>病人姓名</h4>
                    <p>{{ orderItem.patientName }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                <el-card shadow="never">
                    <h4>就诊科室</h4>
                    <p>{{ orderItem.deptName }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                <el-card shadow="never">
                    <h4>就诊医生</h4>
                    <p>{{ orderItem.doctorName }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                <el-card shadow="never">
                    <h4>订单号</h4>
                    <p>{{ orderItem.outTradeNo }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                <el-card shadow="never">
                    <h4>订单金额</h4>
                    <p>{{ orderItem.Fee }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="orderItem.type != '1'">
                <el-card shadow="never">
                    <h4>医保支付金额</h4>
                    <p>{{orderItem.type == '2'?orderItem.Fee:orderItem.YBFee }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="orderItem.type == '3'">
                <el-card shadow="never">
                    <h4>现金支付金额</h4>
                    <p>{{ (Number(orderItem.Fee) - Number(orderItem.YBFee)).toFixed(2) }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                <el-card shadow="always" :body-style="{ backgroundColor: '#c6e2ff' }">
                    <h4>现金支付状态</h4>
                    <p>{{ orderItem.status == 2 ? "已退款" : wxorder }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                <el-card shadow="always" :body-style="{ backgroundColor: '#c6e2ff' }">
                    <h4>订单状态状态</h4>
                    <el-text class="mx-1">{{ orderItem.status == 10 ? '创建订单' : '' }}</el-text>
                    <el-text class="mx-1" type="success">{{ orderItem.status == 0 ? '成功' : '' }}</el-text>
                    <el-text class="mx-1" type="info">{{ orderItem.status == 2 ? '已退款' : '' }}</el-text>
                    <el-text class="mx-1" type="info">{{ orderItem.status == 3 ? '关单未支付' : '' }}</el-text>
                    <el-text class="mx-1" type="danger">{{ orderItem.status == 4 ? '支付成功HIS失败' : '' }}</el-text>
                    <el-text class="mx-1" type="info">{{ orderItem.status == 5 ? '请求HIS中' : '' }}</el-text>
                    <el-text class="mx-1" type="info">{{ orderItem.status == 6 ? '支付中' : '' }}</el-text>
                    <el-text class="mx-1" type="info">{{ orderItem.status == 7 ? '下单失败' : '' }}</el-text>
                    <el-text class="mx-1" type="warning">{{ orderItem.status == 8 ? '预结算成功' : '' }}</el-text>
                    <el-text class="mx-1" type="warning">{{ orderItem.status == 9 ? '未下单' : '' }}</el-text>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="refundOrder.id">
                <el-card shadow="always" :body-style="{ backgroundColor: '#c6e2ff' }">
                    <h4>退款金额</h4>
                    <p>{{ refundOrder.refundAmount }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="refundOrder.id">
                <el-card shadow="always" :body-style="{ backgroundColor: '#c6e2ff' }">
                    <h4>操作员</h4>
                    <p>{{ refundOrder.operator }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="orderItem.hisYjsRequest">
                <el-card shadow="always">
                    <h4>缴费HIS预结算入参</h4>
                    <p>{{ orderItem.hisYjsRequest }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="orderItem.hisYjsRequest">
                <el-card shadow="always">
                    <h4>缴费HIS预结算出参</h4>
                    <p>{{ orderItem.hisYjsResponse }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="orderItem.hisJsRequest">
                <el-card shadow="always">
                    <h4>缴费HIS结算入参</h4>
                    <p>{{ orderItem.hisJsRequest }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="orderItem.hisJsRequest">
                <el-card shadow="always">
                    <h4>缴费HIS结算出参</h4>
                    <p>{{ orderItem.hisJsResponse }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="orderItem.hisYBYjsRequest">
                <el-card shadow="always">
                    <h4>缴费HIS医保预结算入参</h4>
                    <p>{{ orderItem.hisYBYjsRequest }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="orderItem.hisYBYjsRequest">
                <el-card shadow="always">
                    <h4>缴费HIS医保预结算出参</h4>
                    <p>{{ orderItem.hisYBYjsResponse }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="orderItem.hisYBJsRequest">
                <el-card shadow="always">
                    <h4>缴费HIS医保结算入参</h4>
                    <p>{{ orderItem.hisYBJsRequest }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="orderItem.hisYBJsRequest">
                <el-card shadow="always">
                    <h4>缴费HIS医保结算出参</h4>
                    <p>{{ orderItem.hisYBJsResponse }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="mzjfyb.id">
                <el-card shadow="always">
                    <h4>银海医保数据</h4>
                    <el-collapse v-model="activeNames">
                        <el-collapse-item title="1101" name="1">
                            <div>
                                入参：{{ mzjfyb.request1101 }}
                            </div>
                            <div>
                                出参：{{ mzjfyb.response1101 }}
                            </div>
                        </el-collapse-item>
                        <el-collapse-item title="2201" name="2">
                            <div>
                                入参：{{ mzjfyb.request2201 }}
                            </div>
                            <div>
                                出参：{{ mzjfyb.response2201 }}
                            </div>
                        </el-collapse-item>
                        <el-collapse-item title="2203A" name="3">
                            <div>
                                入参：{{ mzjfyb.request2203A }}
                            </div>
                            <div>
                                出参：{{ mzjfyb.response2203A }}
                            </div>
                        </el-collapse-item>
                        <el-collapse-item title="2204" name="4">
                            <div>
                                入参：{{ mzjfyb.request2204 }}
                            </div>
                            <div>
                                出参：{{ mzjfyb.response2204 }}
                            </div>
                        </el-collapse-item>
                        <el-collapse-item title="2206A" name="5">
                            <div>
                                入参：{{ mzjfyb.request2206A }}
                            </div>
                            <div>
                                出参：{{ mzjfyb.response2206A }}
                            </div>
                        </el-collapse-item>
                        <el-collapse-item title="2207A" name="6">
                            <div>
                                入参：{{ mzjfyb.request2207A }}
                            </div>
                            <div>
                                出参：{{ mzjfyb.response2207A }}
                            </div>
                        </el-collapse-item>
                    </el-collapse>
                </el-card>
            </el-col>
        </el-row>
        <template #footer>

            <el-popover :visible="isRefund" placement="bottom" :width="400">
                <el-text class="mx-1" type="danger">{{
                    orderItem.status == 0 ? '该订单HIS已结算，请确认HIS系统数据已经处理，再进行退款。' : '' }}</el-text>
                <p> <el-text class="mx-1" type="danger">{{
                    orderItem.status == 0 && (orderItem.type == '2' || orderItem.type == '3') ?
                        '该订单是医保订单，请确认HIS系统数据已经处理，这里只进行现金部分退款。' : '' }}</el-text></p>
                <p>
                    <el-text class="mx-1" type="danger">{{
                        orderItem.status == 4 ? '该订单HIS结算失败，医保订单将冲正处理。' : '' }}</el-text>
                    <el-text class="mx-1" type="danger">{{ '可能存在网络延迟等情况，请确认HIS系统中数据状态，再进行退款或医保冲正。' }}</el-text>
                </p>
                <template #reference>
                    <el-button :icon="Stamp" @click="isRefund = true" type="danger" plain>退款</el-button>
                </template>
                <el-form label-width="auto">
                    <el-row :gutter="25">
                        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                            <el-form-item label="退款金额（元）" :rules="[{ required: true, message: '必填' }]">
                                <el-input v-model="refundAmount"
                                    :placeholder="`最多${(Number(orderItem.Fee) - Number(orderItem.YBFee)).toFixed(2)}`" />
                            </el-form-item>
                        </el-col>
                        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                            <el-form-item>
                                <el-button type="primary" :icon="Edit" @click="tui">确认退款</el-button>
                                <el-button type="success" :icon="Edit" @click="tuiyb"
                                    v-if="orderItem.status == 4 && (orderItem.type == '2' || orderItem.type == '3')">医保冲正退款</el-button>
                                <el-button type="info" :icon="Close" @click="isRefund = false">取消</el-button>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
            </el-popover>
        </template>
        <el-dialog @close="showtip = false" v-model="showtip">
            <div class="tip">
                <p class="ml10">医保冲正，不能使用浏览器操作，确认已经安装银海控件，安装客户端</p>
                <el-button type="success" @click="donwload">下载客户端</el-button>
                <el-button type="success" @click="donwloadyh">下载银海控件</el-button>
                <el-button type="success" @click="donwloadsc">下载操作手册</el-button>
            </div>
        </el-dialog>
    </el-dialog>
</template>
<script setup lang="ts">
import { ref, getCurrentInstance, watchEffect } from 'vue'
import { useThemeConfig } from '/@/stores/themeConfig';

import { Order, RefundOrder } from '/@/types/interfaceType'
import { axiosGet, axiosPost } from '/@/utils/request'
import { Stamp, Edit, Close } from '@element-plus/icons-vue';
import { storeToRefs } from 'pinia';

declare const window: any

const { proxy } = getCurrentInstance() as any
const props = defineProps(['orderItem', "showdrawer", "drawerTitle"])
const emit = defineEmits(['close'])
let showdrawer = ref(false)
let orderItem = ref<Order>({})
let wxorder = ref("")
let user = ref(proxy.$getSession('user'))
const storeThemeConfig = useThemeConfig()
const { themeConfig } = storeToRefs(storeThemeConfig)
let refundOrder = ref<RefundOrder>({})
let mzjfyb = ref<any>({})
let showtip = ref(false)
let activeNames = ref([])
let isRefund = ref(false)
let refundAmount = ref('')

function close() {
    orderItem.value = {}
    emit('close')
}

const getQuery = async () => {
    if (orderItem.value.type == '2') {
        wxorder.value = "纯医保"
        return
    }
    let info = await axiosPost('/order/queryOrder', { outTradeNo: orderItem.value.outTradeNo })
    if (info.code == 0) {
        wxorder.value = info.response.trade_state_desc
    } else {
        wxorder.value = info.response.message
    }
}
// const queryRefund = async () => {
//     let info = await axiosPost('/order/queryRefund', { outTradeNo: orderItem.value.outTradeNo })
//     if (info.code == 0) {
//         wxorder.value = "已退款"
//     } else {

//     }
// }

const getyb = async () => {
    let info = await axiosPost('/order/findmzjfyb', { mzjfId: orderItem.value.id })
    if (info.code == 0) {
        mzjfyb.value = info.response ? info.response : {}
    }
    window.DeviceYhchsCx = DeviceYhchsCx
}

const tui = async () => {
    let params = {
        outTradeNo: orderItem.value.outTradeNo,
        refundAmount: refundAmount.value,
        patientId: orderItem.value.patientId,
        patientName: orderItem.value.patientName,
        operator: user.value.userName,
        outRefundNo: new Date().getTime().toString(),
        reason: '退款',
        totalAmount: orderItem.value.Fee,
        type: 'mz'
    }
    let info = await axiosPost('/order/refund', params)
    if (info.code == 0) {
        proxy.$elmessage({ message: '退款成功', type: 'success' })
        close()
    } else {
        proxy.$elmessage({ message: info.response, type: 'error' })
    }
}

const tuiyb = async () => {
    try {
        let msgid = JSON.parse(mzjfyb.value.request2207A).msgid
        let psnno = JSON.parse(mzjfyb.value.patinfo).psn_no
        let insuplcadmdvs = JSON.parse(mzjfyb.value.patinfo).insuplc_admdvs
        device.js_yhchs_cx(msgid, psnno, insuplcadmdvs, '2207A')
    } catch (err) {
        showtip.value = true
    }
}

const DeviceYhchsCx = async (info: any) => {
    if (info.code == 0) {

        let params = {
            type: 'mz',
            outTradeNo: orderItem.value.outTradeNo,
            refundAmount: refundAmount.value,
            patientId: orderItem.value.patientId,
            patientName: orderItem.value.patientName,
            operator: user.value.userName,
            outRefundNo: new Date().getTime().toString(),
            reason: '退款',
            totalAmount:  (Number(orderItem.value.Fee) - Number(orderItem.value.YBFee)).toFixed(2),
        }
        const resinfo = await axiosPost('/order/refundYb', params)
        if (resinfo.code == 0) {
            proxy.$elmessage({ message: '医保冲正退款成功', type: 'success' })
            close()
        } else {
            proxy.$elmessage({ message: resinfo.response, type: 'error' })
        }

    } else {
        proxy.$elmessage({ message: info.data, type: 'error' })
    }
}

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

watchEffect(() => {
    orderItem.value = props.orderItem
    showdrawer.value = props.showdrawer
    getQuery()
    if (orderItem.value.type != '1') {
        getyb()
    }
})
</script>
<style scoped>
.el-card>>>.el-card__body {
    padding: 5px 20px;
}

h4 {
    margin: 10px 0
}

.tip {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}
</style>
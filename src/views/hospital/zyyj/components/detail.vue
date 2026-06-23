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
                    <h4>订单号金额</h4>
                    <p>{{ orderItem.Fee }}</p>
                </el-card>
            </el-col>

            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                <el-card shadow="always" :body-style="{ backgroundColor: '#c6e2ff' }">
                    <h4>现金支付状态</h4>
                    <p>{{ wxorder }}</p>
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

            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                <el-card shadow="always">
                    <h4>预缴HIS入参</h4>
                    <p>{{ orderItem.hisJsRequest }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                <el-card shadow="always">
                    <h4>预费HIS出参</h4>
                    <p>{{ orderItem.hisJsResponse }}</p>
                </el-card>
            </el-col>
        </el-row>

        <template #footer>

            <el-popover :visible="isRefund" placement="bottom" :width="400">
                <el-text class="mx-1" type="danger">{{
                    orderItem.status == 0 ? '该订单HIS已结算，请确认HIS系统数据已经处理，再进行退款。' : '' }}</el-text>
                <p>
                    <el-text class="mx-1" type="danger">{{ '可能存在网络延迟等情况，请确认HIS系统中数据状态，再进行退款。' }}</el-text>
                </p>
                <template #reference>
                    <el-button :icon="Stamp" @click="isRefund = true" type="danger" plain>退款</el-button>
                </template>
                <el-form label-width="auto">
                    <el-row :gutter="25">
                        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                            <el-form-item label="退款金额（元）" :rules="[{ required: true, message: '必填' }]">
                                <el-input v-model="refundAmount"
                                    :placeholder="`最多${Number(orderItem.Fee) .toFixed(2)}`" />
                            </el-form-item>
                        </el-col>
                        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
                            <el-form-item>
                                <el-button type="primary" :icon="Edit" @click="tui">确认退款</el-button>
                                <el-button type="info" :icon="Close" @click="isRefund = false">取消</el-button>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
            </el-popover>
        </template>
    </el-dialog>
</template>
<script setup lang="ts">
import { ref, getCurrentInstance, watchEffect } from 'vue'
import { useThemeConfig } from '/@/stores/themeConfig';

import { Order, RefundOrder } from '/@/types/interfaceType'
import { axiosPost } from '/@/utils/request'
import { Stamp, Edit, Close } from '@element-plus/icons-vue';
import { storeToRefs } from 'pinia';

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


const tui = async () => {
    let params = {
        outTradeNo: orderItem.value.outTradeNo,
        refundAmount: refundAmount.value,
        patientId: orderItem.value.patientId,
        patientName: orderItem.value.patientName,
        operator:user.value.userName,
        outRefundNo: new Date().getTime().toString(),
        reason: '退款',
        totalAmount: orderItem.value.Fee,
        type: 'zy'

    }
    let info = await axiosPost('/order/refund', params)
    if (info.code == 0) {
        proxy.$elmessage({ message: '退款成功', type: 'success' })
        close()
    } else {
        proxy.$elmessage({ message: info.response, type: 'error' })
    }
}

watchEffect(() => {
    orderItem.value = props.orderItem
    showdrawer.value = props.showdrawer
    getQuery()
})
</script>
<style scoped>
.wrap {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;

}

.el-card {
    margin: 10px 0;

}

.el-card>>>.el-card__body {
    padding: 5px 20px;
}

h4 {
    margin: 10px 0
}
</style>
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
                    <p>{{ orderItem.YBFee }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20" v-if="orderItem.type != '1'">
                <el-card shadow="never">
                    <h4>现金支付金额</h4>
                    <p>{{ orderItem.SFFee }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
                <el-card shadow="always" :body-style="{ backgroundColor: '#c6e2ff' }">
                    <h4>现金支付状态</h4>
                    <p>{{ orderItem.status == 2  ? "已退款" : wxorder }}</p>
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
                    <h4>缴费HIS预交金结算入参</h4>
                    <p>{{ orderItem.hisJsRequest }}</p>
                </el-card>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="orderItem.hisJsRequest">
                <el-card shadow="always">
                    <h4>缴费HIS预交金结算出参</h4>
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
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" v-if="cyjsyb.id">
                <el-card shadow="always">
                    <h4>银海医保数据</h4>
                    <el-collapse v-model="activeNames">
                        <el-collapse-item title="1101" name="1">
                            <div>
                                入参：{{ cyjsyb.request1101 }}
                            </div>
                            <div>
                                出参：{{ cyjsyb.response1101 }}
                            </div>
                        </el-collapse-item>
                        <el-collapse-item title="2402" name="2">
                            <div>
                                入参：{{ cyjsyb.request2402 }}
                            </div>
                            <div>
                                出参：{{ cyjsyb.response2402 }}
                            </div>
                        </el-collapse-item>
                        <el-collapse-item title="2301" name="3">
                            <div>
                                入参：{{ cyjsyb.request2301 }}
                            </div>
                            <div>
                                出参：{{ cyjsyb.response2301 }}
                            </div>
                        </el-collapse-item>
                        <el-collapse-item title="2303A" name="4">
                            <div>
                                入参：{{ cyjsyb.request2303A }}
                            </div>
                            <div>
                                出参：{{ cyjsyb.response2303A }}
                            </div>
                        </el-collapse-item>
                        <el-collapse-item title="2304A" name="5">
                            <div>
                                入参：{{ cyjsyb.request2304A }}
                            </div>
                            <div>
                                出参：{{ cyjsyb.response2304A }}
                            </div>
                        </el-collapse-item>

                    </el-collapse>
                </el-card>
            </el-col>
        </el-row>

        <template #footer>
            <span class="dialog-footer" v-if="orderItem.type == '1'">
                <el-button :icon="Stamp" @click="tui" type="danger" plain
                    v-if="orderItem.status != 0 && orderItem.status != 2 && orderItem.status == 4">全额退款</el-button>
            </span>
            <span class="dialog-footer" v-else>
                <el-button :icon="Stamp" @click="tuiyb" type="danger" plain
                    v-if="orderItem.status != 0 && orderItem.status != 2 && (orderItem.status == 4 || orderItem.status == 6)">医保冲正</el-button>
            </span>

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
                                <el-button type="primary" :icon="Edit" @click="tui"
                                    v-if="orderItem.type != '2'">确认退款</el-button>
                                <el-button type="success" :icon="Edit" @click="tuiyb"
                                    v-if="(orderItem.status == 4 || orderItem.status == 6) && (orderItem.type == '2' || orderItem.type == '3')">医保冲正退款</el-button>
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
import { axiosPost } from '/@/utils/request'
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
let cyjsyb = ref<any>({})
let activeNames = ref([])
let showtip = ref(false)
let isRefund = ref(false)
let refundAmount = ref('')

function close() {
    orderItem.value = {}
    emit('close')
}

const getQuery = async () => {
    let info = await axiosPost('/order/queryOrder', { outTradeNo: orderItem.value.outTradeNo })
    if (info.code == 0) {
        wxorder.value = "已支付"
        queryRefund()
    } else {
        wxorder.value = "未支付"
    }

}

const queryRefund = async () => {
    let info = await axiosPost('/order/queryRefund', { outTradeNo: orderItem.value.outTradeNo })
    if (info.code == 0) {
        wxorder.value = "已退款"
    } else {

    }
}

const getyb = async () => {
    let info = await axiosPost('/order/findcyjsyb', { cyjsId: orderItem.value.id })
    if (info.code == 0) {
        cyjsyb.value = info.response ? info.response : {}
    }
    window.DeviceYhchsCx = DeviceYhchsCx
    window.DeviceYhchs2405 = DeviceYhchs2405
    window.DeviceYhchs2302 = DeviceYhchs2302
}

const tui = async () => {
    let params = {
        outTradeNo: orderItem.value.outTradeNo,
        refundAmount: Math.floor(Number(orderItem.value.Fee) * 100).toString(),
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

const tuiyb = async () => {
    try {
        let msgid = JSON.parse(cyjsyb.value.request2304A).msgid
        let psnno = JSON.parse(cyjsyb.value.patinfo).psn_no
        let insuplcadmdvs = JSON.parse(cyjsyb.value.patinfo).insuplc_admdvs
        device.js_yhchs_cx(msgid, psnno, insuplcadmdvs, '2304A')
    } catch (err) {
        showtip.value = true
    }
}

const DeviceYhchs2405 = async (info: any) => {
    if (info.code == 0) {
        device.js_cy_2302(JSON.stringify(JSON.parse(cyjsyb.value.response2301).output), JSON.stringify({mdtrt_id:JSON.parse(cyjsyb.value.response2402).input.dscginfo.mdtrt_id,psn_no:JSON.parse(cyjsyb.value.patinfo).psn_no,card_token:JSON.parse(cyjsyb.value.patinfo).card_token,insuplc_admdvs:JSON.parse(cyjsyb.value.patinfo).insuplc_admdvs}), )
        // proxy.$elmessage({ message: '医保冲正退款成功', type: 'success' })
        // close()
    } else {
        proxy.$elmessage({ message: '医保冲正成功，撤销出院失败' + info.msg, type: 'error' })

    }
}

const DeviceYhchs2302 = async (info: any) => {
    if (info.code == 0) {
        proxy.$elmessage({ message: '医保冲正成功，撤销出院成功', type: 'success' })
        close()
    } else {
        proxy.$elmessage({ message: '医保冲正成功，撤销明细失败' + info.msg, type: 'error' })

    }
}

const DeviceYhchsCx = async (info: any) => {
    if (info.code == 0) {

        let params = {
            type: 'cy',
            outTradeNo: orderItem.value.outTradeNo,
            refundAmount: Math.floor((Number(orderItem.value.Fee) - Number(orderItem.value.YBFee)) * 100).toString(),
        }
        const resinfo = await axiosPost('/order/refundYb', params)
        if (resinfo.code == 0) {
            device.js_yhchs_2405(JSON.parse(cyjsyb.value.patinfo).psn_no, JSON.parse(cyjsyb.value.patinfo).card_token, JSON.parse(cyjsyb.value.request2402).input.dscginfo.mdtrt_id, JSON.parse(cyjsyb.value.patinfo).insuplc_admdvs)

        } else {
            proxy.$elmessage({ message: info.response, type: 'error' })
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
    const url = `${themeConfig.value.fileUrl}/医保安全控件(四川省)231101(1).exe`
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
    if (orderItem.value.type != '2') {
        getQuery()
    }
    if (orderItem.value.type != '1') {
        getyb()
    }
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
<template>
	<el-drawer v-model="showdrawer" :title="drawerTitle" direction="rtl" size="40%" @close="close">
		<el-card shadow="hover">
			<div class="header">
				<div class="img">
					<img src="../../../../assets/自助机.jpg" alt="" />
				</div>
				<div class="right">
					<div class="right-top">
						<div :gutter="10" class="mb20">
							<el-button type="success" class="mb10"
								@click="DialogPageMenuRef.openDialog(terminal.id)">页面按钮配置</el-button>
							<el-button type="success" class="mb10"
								@click="DialogBannerRef.openDialog(terminal.id)">页面轮播配置</el-button>
							<el-button type="success" class="mb10"
								@click="DialogCloseTimeRef.openDialog(terminal.id)">关机时间配置</el-button>
						</div>
						<div class="mb20">
							<p class="mb10">
								<el-input v-model="terminal.IP" disabled>
									<template #prepend>
										<el-text class="mx-1" style="width: 50px">IP地址：</el-text>
									</template>
								</el-input>
							</p>
							<p class="mb10">
								<el-input v-model="terminal.MAC" disabled>
									<template #prepend>
										<el-text class="mx-1" style="width: 50px">MAC地址：</el-text>
									</template>
								</el-input>
							</p>
							<p class="mb10">
								
								<el-select v-model="terminal.version" placeholder="版本" :disabled="disabled">
									<el-option v-for="(item, index) in version" :key="index"
										:label="`${item.versions} ${item.description}`" :value="item.versions" />
								</el-select>
							</p>
							<p class="mb10">
								<el-input v-model="terminal.address" :disabled="disabled">
									<template #prepend>
										<el-text class="mx-1" style="width: 50px">安装位置：</el-text>
									</template>
								</el-input>
							</p>
							<p class="mb10">
								<el-input v-model="terminal.NO" :disabled="disabled">
									<template #prepend>
										<el-text class="mx-1" style="width: 50px">编号：</el-text>
									</template>
								</el-input>
							</p>
						</div>
						<div class="btn">
							<el-row :gutter="0" class="mb20">
								<el-col :xs="24" :sm="7" :md="7" :lg="7" :xl="7" class="mb5 ml5">
									<el-button type="primary" @click="disabled = !disabled">{{ disabled ? '解除锁定' :
										'锁定操作' }}</el-button>
								</el-col>
								<el-col :xs="24" :sm="7" :md="7" :lg="7" :xl="7" class="mb5 ml5">
									<el-button type="success" :disabled="disabled" @click="update">保存修改</el-button>
								</el-col>
								<el-col :xs="24" :sm="7" :md="7" :lg="7" :xl="7" class="mb5 ml5">
									<el-button type="danger" :disabled="disabled" @click="remove">删除终端</el-button>
								</el-col>
								<el-col :xs="24" :sm="7" :md="7" :lg="7" :xl="7" class="mb5 ml5">
									<el-button type="warning" :disabled="disabled"
										@click="send('refresh_terminal')">更新程序</el-button>
								</el-col>
								<el-col :xs="24" :sm="7" :md="7" :lg="7" :xl="7" class="mb5 ml5">
									<el-button type="warning" :disabled="disabled"
										@click="send('refresh_terminal')">重启程序</el-button>
								</el-col>
								<el-col :xs="24" :sm="7" :md="7" :lg="7" :xl="7" class="mb5 ml5">
									<el-button type="warning" :disabled="disabled"
										@click="send('refresh_windows')">重启终端</el-button>
								</el-col>
								<el-col :xs="24" :sm="7" :md="7" :lg="7" :xl="7" class="mb5 ml5">
									<el-button type="danger" :disabled="disabled"
										@click="send('close_windows')">关机</el-button>
								</el-col>
							</el-row>
						</div>
					</div>
				</div>
			</div>
		</el-card>
		<el-card shadow="hover" class="mb20">
			<el-dropdown class="mb15" split-button type="primary" @click="handleClick" @command="command">
				{{ device.id ? `确认添加${device.name}硬件` : '选择添加硬件' }}
				<template #dropdown>
					<el-dropdown-menu>
						<el-dropdown-item v-for="(item, index) in devices" :key="index" :command="item">{{ item.identify
						}} | {{ item.name
							}}</el-dropdown-item>
					</el-dropdown-menu>
				</template>
			</el-dropdown>
			<div class="mb15">
				<el-tag class="ml10 mb10" v-for="tag in terminal.devices" :key="tag.name" closable type="success"
					@close="tagclose(tag)">
					{{ tag.identify }} | {{ tag.name }}
				</el-tag>
			</div>
		</el-card>
		<el-card shadow="hover" class="mb20">
			<el-collapse @change="collapseChange">
				<el-collapse-item title="日志" name="1">
					<div class="system-menu-search mb15">
						<el-input v-model="logText" style="width: 250px">
							<template #prepend>
								<el-text class="mx-1">关键字</el-text>
							</template>
							<template #append>
								<el-button :icon="Search" @click="searchLogs" />
							</template>
						</el-input>
					</div>
					<el-scrollbar max-height="300px" @scroll="scroll">
						<div class="logwarp">
							<el-text class="mx-1 " v-for="(item, index) in log" :key="index">
								{{ item.create_time }}：{{ item.logs }}<br />
							</el-text>
						</div>
					</el-scrollbar>
				</el-collapse-item>
				<el-collapse-item title="全部配置" name="2">
					<el-input class="mb5 ml5" v-model="item.value" :disabled="disabled"
						v-for="(item, index) in terminalConfig" :key="index">
						<template #prepend>
							<el-text class="mx-1" style="width: 200px">{{ item.name }}|{{ item.code }}：</el-text>
						</template>
						<template #suffix>
							<el-button :disabled="disabled" link :icon="Edit" @click="updateConfig(item)" />
							<el-button :disabled="disabled" link :icon="Delete" @click="removeConfig(item)" />
						</template>
					</el-input>
					<el-input v-if="config.length" v-model="selectConfig.value" disabled class="mb5 ml5"
						placeholder="配置值">
						<template #prepend>
							<el-select v-model="selectConfig" placeholder="选择配置" style="width: 200px" value-key="id">
								<el-option v-for="(item, index) in config" :key="index"
									:label="`${item.name}|${item.code}`" :value="item" />
							</el-select>
						</template>
						<template #suffix>
							<el-button link :icon="Check" @click="createConfig" />
						</template>
					</el-input>
					<el-button class="mb15" type="primary" @click="getConfig">添加配置</el-button>
				</el-collapse-item>
			</el-collapse>
		</el-card>
		<pageMenu ref="DialogPageMenuRef" />
		<banner ref="DialogBannerRef" />
		<closeTime ref="DialogCloseTimeRef" />
	</el-drawer>
</template>
<script setup lang="ts">
import { getCurrentInstance, ref, onMounted } from 'vue';
import { Edit, Delete, Check, Search } from '@element-plus/icons-vue';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';
import { Config, Device, Logs, Terminal, Terminal_config, Version } from '../../../../types/interfaceType';
import { axiosPost } from '../../../../utils/request';
import pageMenu from './pageMenu.vue';
import banner from './banner.vue';
import closeTime from './closeTime.vue';

const { proxy } = getCurrentInstance() as any;
const emit = defineEmits(['close']);
let showdrawer = ref(false);
let drawerTitle = ref('');
let terminal = ref<Terminal>({});
let terminalConfig = ref<Terminal_config[]>([]);
const storeThemeConfig = useThemeConfig();
const { themeConfig } = storeToRefs(storeThemeConfig);
let loading = ref(false);
let disabled = ref(true);
let version = ref<Version[]>([]);
let DialogPageMenuRef = ref();
let DialogBannerRef = ref();
let DialogCloseTimeRef = ref();
let devices = ref<Device[]>([]);
let device = ref<Device>({});
let config = ref<Config[]>([]);
let formterminalConfig = ref<Terminal_config>({});
let selectConfig = ref<Config>({});
let logText = ref('');
let log = ref<Logs[]>([]);
let logPage = ref({ page: 1, pageSize: 20 });

const collapseChange = (val: string) => {
	if (val == '1') {
		logPage.value.page = 1
		log.value = []
		getlogs(false)
	} else {

	}
}

const scroll = (val: any) => {
	if (Number(document.querySelector('.logwarp')?.scrollHeight) - 310 < val.scrollTop) {
		getlogs(true)
	}
}

const searchLogs = () => {
	logPage.value.page = 1
	log.value = []
	getlogs(false)
}

const getlogs = async (more: boolean) => {
	more ? (logPage.value.page = logPage.value.page + 1) : ''
	let params = {
		text: logText.value,
		page: logPage.value.page,
		pageSize: logPage.value.pageSize,
		terminalId: terminal.value.id,
	};
	const info = await axiosPost('/terminal/findLogs', params);
	if (info.code == 0) {
		if (log.value.length < info.response.total) {
			log.value = [...log.value, ...info.response.logs];
		} else {
			more ? (logPage.value.page = logPage.value.page - 1) : '';
		}
	} else {
		proxy.$notify({ message: info.response, type: 'error' });
	}
};

const getTerminalConfig = async (id: number) => {
	loading.value = true;
	let info = await axiosPost('/terminal/findOne', { id: id });
	if (info.code == 0) {
		terminal.value = info.response.terminal;
		terminalConfig.value = info.response.config;
		drawerTitle.value = `自助机终端${terminal.value.id}：${terminal.value.IP}`;
	} else {
		proxy.$notify({ message: info.response, type: 'error' });
	}
	loading.value = false;
};

const update = async () => {
	const info = await axiosPost('/terminal/update', terminal.value);
	if (info.code == 0) {
		proxy.$notify({ message: info.response, type: 'success' });
		getTerminalConfig(terminal.value.id ? terminal.value.id : 0);
	} else {
		proxy.$notify({ message: info.response, type: 'error' });
	}
};

const remove = async () => {
	const info = await axiosPost('/terminal/remove', terminal.value);
	if (info.code == 0) {
		proxy.$notify({ message: info.response, type: 'success' });
		close();
	} else {
		proxy.$notify({ message: info.response, type: 'error' });
	}
};

//获取
const getVersion = async () => {
	let info = await axiosPost('/version/find', {});
	if (info.code == 0) {
		version.value = info.response;
	} else {
		proxy.$notify({ message: info.response, type: 'error' });
	}
};

const getDevice = async () => {
	let info = await axiosPost('/device/find', {});
	if (info.code == 0) {
		devices.value = info.response;
	} else {
		proxy.$notify({ message: info.response, type: 'error' });
	}
};

const handleClick = async () => {
	if (device.value.id) {
		const info = await axiosPost('/terminal/createDevice', { id: terminal.value.id, device: device.value });
		if (info.code == 0) {
			getTerminalConfig(terminal.value.id ? terminal.value.id : 0);
			device.value = {};
			proxy.$notify({ message: info.response, type: 'success' });
		} else {
			proxy.$notify({ message: info.response, type: 'error' });
		}
	} else {
		proxy.$notify({ message: '请选择硬件设备', type: 'error' });
	}
};

const command = (...args: any[]) => {
	device.value = args[0];
};

const tagclose = async (item: Device) => {
	const info = await axiosPost('/terminal/removeDevice', { terminalId: terminal.value.id, deviceId: item.id });
	if (info.code == 0) {
		proxy.$notify({ message: info.response, type: 'success' });
		getTerminalConfig(terminal.value.id ? terminal.value.id : 0);
	} else {
		proxy.$notify({ message: info.response, type: 'error' });
	}
};

const getConfig = async () => {
	let info = await axiosPost('/config/find', {});
	console.log(info);
	if (info.code == 0) {
		config.value = info.response;
	} else {
		proxy.$notify({ message: info.response, type: 'error' });
	}
};

const createConfig = async () => {
	formterminalConfig.value.terminalId = terminal.value.id;
	formterminalConfig.value.name = selectConfig.value.name;
	formterminalConfig.value.code = selectConfig.value.code;
	formterminalConfig.value.value = selectConfig.value.value;
	formterminalConfig.value.sort = selectConfig.value.sort;
	const info = await axiosPost('/terminal/createConfig', formterminalConfig.value);
	if (info.code == 0) {
		proxy.$notify({ message: info.response, type: 'success' });
		config.value = [];
		getTerminalConfig(terminal.value.id ? terminal.value.id : 0);
	} else {
		proxy.$notify({ message: info.response, type: 'error' });
	}
};

const updateConfig = async (item: Terminal_config) => {
	let info = await axiosPost('/terminal/updateConfig', item);
	if (info.code == 0) {
		proxy.$notify({ message: info.response, type: 'success' });
	} else {
		proxy.$notify({ message: info.response, type: 'error' });
	}
};

const removeConfig = async (item: Terminal_config) => {
	let info = await axiosPost('/terminal/removeConfig', item);
	if (info.code == 0) {
		proxy.$notify({ message: info.response, type: 'success' });
		getTerminalConfig(Number(terminal.value.id))
	} else {
		proxy.$notify({ message: info.response, type: 'error' });
	}
};

const send = (msg: string) => {
	proxy.$websocket.Send({ event: 'message', targetId: terminal.value.id, message: { type: msg } });
};

// 打开弹窗
const openDialog = (itemId: number) => {
	logPage.value.page = 1
	log.value = []
	getTerminalConfig(itemId);
	getVersion();
	getDevice();
	showdrawer.value = true;
};

const close = () => {
	showdrawer.value = false;
	emit('close');
};

onMounted(() => { });

defineExpose({
	openDialog,
});
</script>
<style scoped lang="scss">
.el-upload__text {
	width: 400px;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
}

.header {
	display: flex;

	.img {
		flex: 1;

		img {
			width: 100%;
			height: 100%;
			object-fit: contain;
		}
	}

	.right {
		flex: 3;
		margin-left: 20px;
	}
}
</style>
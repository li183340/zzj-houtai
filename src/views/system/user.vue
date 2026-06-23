<template>
	<div class="personal layout-pd">
		<el-row>
			<!-- 个人信息 -->
			<el-col :xs="24" :sm="16">
				<el-card shadow="hover" header="个人信息">
					<div class="personal-user">
						<div class="personal-user-left">
							<el-upload class="h100 personal-user-left-upload"
                                            :headers="{ Authorization: token }" :action="themeConfig.Url+'/upload/file'"
                                            :on-success="handleAvatarSuccess" @on-error="handleAvatarError" :data="{dirName:'user'}">
                                            <img class="upload_img" :src="avatar_url" />
                                        </el-upload>
						</div>
						<div class="personal-user-right">
							<el-row>
								<el-col :span="24" class="personal-title mb18">{{ currentTime }}，{{manage.userName}}！ </el-col>
								<el-col :span="24">
									<el-row>
										<el-col :xs="24" :sm="8" class="personal-item mb6">
											<div class="personal-item-label">昵称：</div>
											<div class="personal-item-value">{{manage.nickName}}</div>
										</el-col>
										<el-col :xs="24" :sm="16" class="personal-item mb6">
											<div class="personal-item-label">部门：</div>
											<div class="personal-item-value">{{manage.department}}</div>
										</el-col>
									</el-row>
								</el-col>
								<el-col :span="24">
									<el-row>
										<el-col :xs="24" :sm="8" class="personal-item mb6">
											<div class="personal-item-label">登录IP：</div>
											<div class="personal-item-value">{{user.ip}}</div>
										</el-col>
										<el-col :xs="24" :sm="16" class="personal-item mb6">
											<div class="personal-item-label">登录时间：</div>
											<div class="personal-item-value">{{user.dateTime}}</div>
										</el-col>
									</el-row>
								</el-col>
							</el-row>
						</div>
					</div>
				</el-card>
			</el-col>

			<!-- 消息通知 -->
			<!-- <el-col :xs="24" :sm="8" class="pl15 personal-info">
				<el-card shadow="hover">
					<template #header>
						<span>消息通知</span>
						<span class="personal-info-more">更多</span>
					</template>
					<div class="personal-info-box">
						<ul class="personal-info-ul">
							<li v-for="(v, k) in state.newsInfoList" :key="k" class="personal-info-li">
								<a :href="v.link" target="_block" class="personal-info-li-title">{{ v.title }}</a>
							</li>
						</ul>
					</div>
				</el-card>
			</el-col> -->

			<!-- 营销推荐 -->
			<!-- <el-col :span="24">
				<el-card shadow="hover" class="mt15" header="营销推荐">
					<el-row :gutter="15" class="personal-recommend-row">
						<el-col :sm="6" v-for="(v, k) in state.recommendList" :key="k" class="personal-recommend-col">
							<div class="personal-recommend" :style="{ 'background-color': v.bg }">
								<SvgIcon :name="v.icon" :size="70" :style="{ color: v.iconColor }" />
								<div class="personal-recommend-auto">
									<div>{{ v.title }}</div>
									<div class="personal-recommend-msg">{{ v.msg }}</div>
								</div>
							</div>
						</el-col>
					</el-row>
				</el-card>
			</el-col> -->

			<!-- 更新信息 -->
			<el-col :span="24">
				<el-card shadow="hover" class="mt15 personal-edit" header="更新信息">
					<div class="personal-edit-title">基本信息</div>
					<el-form :model="manage"  label-width="40px" class="mt35 mb35">
						<el-row :gutter="35">
							<el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb20">
								<el-form-item label="昵称">
									<el-input v-model="manage.nickName" placeholder="请输入昵称" clearable></el-input>
								</el-form-item>
							</el-col>
							<el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb20">
								<el-form-item label="部门">
									<el-input v-model="manage.department" placeholder="请输入邮箱" clearable></el-input>
								</el-form-item>
							</el-col>
						
							
							<el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb20">
								<el-form-item label="手机">
									<el-input v-model="manage.phone" placeholder="请输入手机" clearable></el-input>
								</el-form-item>
							</el-col>
							<el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb20">
								<el-form-item label="性别">
									<el-select v-model="manage.sex" placeholder="请选择性别" clearable class="w100">
										<el-option label="男" value="男"></el-option>
										<el-option label="女" value="女"></el-option>
									</el-select>
								</el-form-item>
							</el-col>
							<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
								<el-form-item>
									<el-button type="primary" @click="edit">
										<el-icon>
											<ele-Position />
										</el-icon>
										更新个人信息
									</el-button>
								</el-form-item>
							</el-col>
						</el-row>
					</el-form>
					<div class="personal-edit-title mb15">账号安全</div>
					<div class="personal-edit-safe-box">
						<div class="personal-edit-safe-item">
							<div class="personal-edit-safe-item-left">
								<div class="personal-edit-safe-item-left-label">账户密码</div>
								<div class="personal-edit-safe-item-left-value">当前密码强度：强</div>
							</div>
							<div class="personal-edit-safe-item-right">
								<el-button text type="primary"  @click="showdrawer = true">立即修改</el-button>
							</div>
						</div>
					</div>
					
					<!-- <div class="personal-edit-safe-box">
						<div class="personal-edit-safe-item">
							<div class="personal-edit-safe-item-left">
								<div class="personal-edit-safe-item-left-label">绑定微信</div>
								<div class="personal-edit-safe-item-left-value">已绑定</div>
							</div>
							<div class="personal-edit-safe-item-right">
								<el-button text type="primary">立即设置</el-button>
							</div>
						</div>
					</div> -->
				</el-card>
			</el-col>
		</el-row>
		<el-dialog v-model="showdrawer" title="编辑密码" :width="themeConfig.dialogWidth"
                        :append-to-body="true">
                        <div>
                            <el-form :model="form" label-width="auto" >
                                <el-form-item label="旧密码" :rules="[{ required: true, message: '必填' }]">
                                    <el-input v-model="form.oldPassword" />
                                </el-form-item>
                                <el-form-item label="新密码" :rules="[{ required: true, message: '必填' }]">
                                    <el-input v-model="form.newPassword" />
                                </el-form-item>
                                <el-form-item>
                                    <el-button   :icon="Edit" @click="changePassword">确认</el-button>
                                </el-form-item>
                            </el-form>
                        </div>
                    </el-dialog>
	</div>
</template>

<script setup lang="ts" name="personal">
import { getCurrentInstance, computed,ref, onMounted } from 'vue';
import { formatAxis } from '/@/utils/formatTime';
import { Manage } from '/@/types/interfaceType';
import { axiosPost } from '/@/utils/request';
import { useThemeConfig } from '/@/stores/themeConfig';
import { storeToRefs } from 'pinia';
import {Edit} from '@element-plus/icons-vue'
import avatar from '/@/assets/avatar.png';
import { Session, Local } from '/@/utils/storage';


const storesThemeConfig = useThemeConfig();
const { themeConfig } = storeToRefs(storesThemeConfig);

const { proxy } = getCurrentInstance() as any

let manage = ref<Manage>({})
let user = ref(proxy.$getSession('user'))
let showdrawer = ref(false)
let form = ref({
    oldPassword: "",
    newPassword: ""
})
let avatar_url = ref("")
let token = ref(sessionStorage.getItem('token'))
let showqrcode = ref(false)
let timer = ref<any>(null)
let qrcode = ref('')

const get = async () => {
    let info = await axiosPost('/user/findOne', { id: user.value.id })
    if (info.code == 0) {
        manage.value = info.response
        if (info.response.avatar) {
            avatar_url.value = themeConfig.value.fileUrl + info.response.avatar
        } else {
            avatar_url.value = avatar
        }
        if(info.response.openid){
            clearInterval(timer.value)
        }
       
    } else {
        proxy.$notify({ message: info.response, type: "error" })
        clearInterval(timer.value)
    }
}

const edit = async () => {
    
    let info = await axiosPost('/user/update', manage.value)
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
        get()
    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const changePassword = async () => {

    let info = await axiosPost('/user/updatePassword', { id: user.value.id, ...form.value })
    if (info.code == 0) {
        proxy.$notify({ message: info.response, type: "success" })
       				Session.clear();
				// 使用 reload 时，不需要调用 resetRoute() 重置路由
				window.location.reload();


    } else {
        proxy.$notify({ message: info.response, type: "error" })
    }
}

const handleAvatarSuccess = (res: any) => {
    let info = proxy.$decrypt(res)
    if (res.code == 0) {
        manage.value.avatar = info.response
        avatar_url.value = themeConfig.value.fileUrl + info.response
    } else {
        proxy.$notify({ message: info.response, type: 'warning' })
    }

}
const handleAvatarError = (res: any) => {
    let info = proxy.$decrypt(res)
    proxy.$notify({ message: info.response, type: 'warning' })
}

const bindwx = () => {
    showqrcode.value = !showqrcode.value
    if (showqrcode.value) {
        proxy.$socket.connect()
        // qrcode.value = `https://192.168.1.33:8082/houtai/#/wxauthid?id=${user.value.id}&type=2`
        qrcode.value = `https://dongnie.9fox.com.cn/houtai/#/wxauth?id=${user.value.id}&type=2`
        timer.value = setInterval(() => {
            getBindwx()
            setTimeout(() => {
                clearInterval(timer.value)
            }, 120000);
        }, 5000)
    } else {
        clearInterval(timer.value)
    }
    
}

const getBindwx = async () => {
    get()
}
onMounted(() => {
    get()
})


// 当前时间提示语
const currentTime = computed(() => {
	return formatAxis(new Date());
});
</script>

<style scoped lang="scss">
@import '../../theme/mixins/index.scss';
.personal {
	.personal-user {
		height: 130px;
		display: flex;
		align-items: center;
		.personal-user-left {
			width: 130px;
			height: 130px;
			border-radius: 3px;
			:deep(.el-upload) {
				height: 100%;
			}
			.personal-user-left-upload {
				img {
					width: 100%;
					height: 100%;
					border-radius: 3px;
				}
				&:hover {
					img {
						animation: logoAnimation 0.3s ease-in-out;
					}
				}
			}
		}
		.personal-user-right {
			flex: 1;
			padding: 0 15px;
			.personal-title {
				font-size: 18px;
				@include text-ellipsis(1);
			}
			.personal-item {
				display: flex;
				align-items: center;
				font-size: 13px;
				.personal-item-label {
					color: var(--el-text-color-secondary);
					@include text-ellipsis(1);
				}
				.personal-item-value {
					@include text-ellipsis(1);
				}
			}
		}
	}
	.personal-info {
		.personal-info-more {
			float: right;
			color: var(--el-text-color-secondary);
			font-size: 13px;
			&:hover {
				color: var(--el-color-primary);
				cursor: pointer;
			}
		}
		.personal-info-box {
			height: 130px;
			overflow: hidden;
			.personal-info-ul {
				list-style: none;
				.personal-info-li {
					font-size: 13px;
					padding-bottom: 10px;
					.personal-info-li-title {
						display: inline-block;
						@include text-ellipsis(1);
						color: var(--el-text-color-secondary);
						text-decoration: none;
					}
					& a:hover {
						color: var(--el-color-primary);
						cursor: pointer;
					}
				}
			}
		}
	}
	.personal-recommend-row {
		.personal-recommend-col {
			.personal-recommend {
				position: relative;
				height: 100px;
				border-radius: 3px;
				overflow: hidden;
				cursor: pointer;
				&:hover {
					i {
						right: 0px !important;
						bottom: 0px !important;
						transition: all ease 0.3s;
					}
				}
				i {
					position: absolute;
					right: -10px;
					bottom: -10px;
					font-size: 70px;
					transform: rotate(-30deg);
					transition: all ease 0.3s;
				}
				.personal-recommend-auto {
					padding: 15px;
					position: absolute;
					left: 0;
					top: 5%;
					color: var(--next-color-white);
					.personal-recommend-msg {
						font-size: 12px;
						margin-top: 10px;
					}
				}
			}
		}
	}
	.personal-edit {
		.personal-edit-title {
			position: relative;
			padding-left: 10px;
			color: var(--el-text-color-regular);
			&::after {
				content: '';
				width: 2px;
				height: 10px;
				position: absolute;
				left: 0;
				top: 50%;
				transform: translateY(-50%);
				background: var(--el-color-primary);
			}
		}
		.personal-edit-safe-box {
			border-bottom: 1px solid var(--el-border-color-light, #ebeef5);
			padding: 15px 0;
			.personal-edit-safe-item {
				width: 100%;
				display: flex;
				align-items: center;
				justify-content: space-between;
				.personal-edit-safe-item-left {
					flex: 1;
					overflow: hidden;
					.personal-edit-safe-item-left-label {
						color: var(--el-text-color-regular);
						margin-bottom: 5px;
					}
					.personal-edit-safe-item-left-value {
						color: var(--el-text-color-secondary);
						@include text-ellipsis(1);
						margin-right: 15px;
					}
				}
			}
			&:last-of-type {
				padding-bottom: 0;
				border-bottom: none;
			}
		}
	}
}
</style>

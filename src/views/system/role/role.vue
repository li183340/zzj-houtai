<template>
  <div>
    <div class="table-demo-container layout-padding">
		  <el-card shadow="hover">
        <div class="system-menu-search mb15">
				  <el-button   type="success" class="ml10" @click="add">
					  <el-icon>
						  <ele-FolderAdd />
					  </el-icon>
					  添加角色
				  </el-button>
			  </div>
        <Table :data="tableData" :column="columns">
          <template #menu="scope">
            <el-tag  type="success" v-for="(item, index) in flattenArray(scope.row.authMenu)">{{ item.meta?.title }}</el-tag>
          </template>
          <template #operate="scope">
            <el-button  type="warning"  @click="edit(scope.row)">编辑</el-button>
            <el-button  type="danger"  @click="del(scope.row.id)">删除</el-button>
          </template>
        </Table>
    </el-card >
	  </div>
    <el-dialog v-model="drawer" :title="title" width="769px" :append-to-body="true" @close="close">
        <el-form :model="auth" label-width="80px" >
          <el-row :gutter="35">
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
              <el-form-item label="角色名称" :rules="[{ required: true, message: '必填' }]">
                <el-input v-model="auth.name" placeholder="管理员" />
              </el-form-item>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
              <el-form-item label="权限标识" :rules="[{ required: true, message: '必填' }]">
                <el-select v-model="auth.level" placeholder="选择权限标识" @change="levelChange">
                  <el-option v-for="(item, index) in levelList" :key="index" :value="item.level"
                    :label="item.levelName" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
              <el-form-item label="权限" :rules="[{ required: true, message: '必填' }]">
                <el-tree-select ref="treeSelect" v-model="value" :data="menus" :render-after-expand="false"
                  placeholder="请先选择权限标识" show-checkbox :props="{ label: (data:any, node:any) => data.meta.title }" node-key="id" multiple
                  :disabled="!(auth.level+'')" />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      <template #footer>
				<span class="dialog-footer">
					<el-button type="primary" @click="onSubmitrole" >确认</el-button>
				</span>
			</template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {
  getCurrentInstance,
  onMounted,
  ref,
  reactive,
  defineAsyncComponent
} from 'vue';

import { storeToRefs } from 'pinia';

import { Edit } from '@element-plus/icons-vue';

import {
  Auth,
  Level,
  Menu,
} from '../../../types/interfaceType';
import { axiosPost } from '../../../utils/request';
import { useThemeConfig } from '/@/stores/themeConfig';


const storesThemeConfig = useThemeConfig();
const { themeConfig } = storeToRefs(storesThemeConfig);

const { proxy } = getCurrentInstance() as any


let treeSelect = ref()
let tableData = ref<Auth[]>([])
let columns = ref<any>([
  {
    label: "角色名称",
    prop: 'name',
    width: 120
  },
  {
    label: "权限",
    prop: 'menu',
  },
  {
    label: '操作',
    prop: "operate",
    fixed: "right",
    width: 200
  },
])
let drawer = ref(false)
let auth = ref<Auth>({})
let menus = ref<Menu[]>([])
let title = ref('')
let user = ref(proxy.$getSession('user'))
let value = ref<any>([])
let levelList = ref<Level[]>([])
//页码


const getAuth = async () => {
  let info = await axiosPost("/auth/findAll", { level: user.value.level })
  if (info.code == 0) {
    tableData.value = info.response
  } else {
    proxy.$notify({ message: info.response, type: "error" })
  }
}


const del = async (id: number) => {
  let info = await axiosPost("/auth/remove", { id: id })
  if (info.code == 0) {
    await getAuth()
    proxy.$notify({ message: info.response, type: "success" })
  } else {
    proxy.$notify({ message: info.response, type: "error" })
  }
}

const edit = async (item: any) => {
  title.value = '编辑角色'
  menus.value = []
  auth.value = item
  await getmenus(item.level)
  value.value = flattenArray(item.authMenu).map(item => item.id)
  await getLevel()
}

const add = async () => {
  title.value = '添加角色'
  auth.value = {}
  menus.value = []
  await getLevel()
}



const onSubmitrole = async () => {
  let select: Menu[] = treeSelect.value.getCheckedNodes(false, true)
  let arr: Menu[] = []
  select.forEach((item, index) => {
    if (item.children && item.children?.length > 0) {
      let children2: Menu[] = []
      select.forEach((item2, index2) => {
        if (item.id == item2.parent) {
          children2.push(item2)
        }
      })
      item.children = children2
      arr.push(item)
    } else {
      if (!item.parent) {
        arr.push(item)
      }
    }
  })
  auth.value.authMenu = arr

  let info = await axiosPost(title.value == '添加角色' ? "/auth/create" : "/auth/update", auth.value)
  if (info.code == 0) {
    drawer.value = false
    proxy.$notify({ message: info.response, type: "success" })
    await getAuth()
  } else {
    proxy.$notify({ message: info.response, type: "error" })
  }




}

const getmenus = async (level: number) => {
  let info = await axiosPost("/menu/findAll", { level: level })
  if (info.code == 0) {
    menus.value = info.response
  } else {
    proxy.$notify({ message: info.response, type: "error" })
  }
}

const getLevel = async () => {

  let info = await axiosPost('/menu/getLevel', { level: user.value.level })
  if (info.code == 0) {
    levelList.value = info.response
    drawer.value = true
  } else {
    proxy.$notify({ message: info.response, type: "error" })
  }
}


const levelChange = async (value: any) => {
  await getmenus(value)

}

const flattenArray = (nestedArray: Menu[]) => {
  let flattenedArray: Menu[] = [];

  function flatten(arr: Menu[]) {
    arr.forEach(item => {
      if (item.children && item.children.length > 0) {
        flatten(item.children);
        if (item.type == '1') {
          flattenedArray.push(item);
        }
      } else {
        if (item.type == '1') {
          flattenedArray.push(item);
        }
      }
    });
  }

  flatten(nestedArray);

  return flattenedArray;
}

const close = () => {
  value.value = []
}
onMounted(() => {
  getAuth()
})
</script>

<style scoped lang="scss">
.table-demo-container {
  width:100%;
	.table-demo-padding {
		padding: 15px;
		.table-demo {
			flex: 1;
			overflow: hidden;
		}
	}
}
</style>
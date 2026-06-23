<template>
    <el-input v-model="searchinput" placeholder="关键字">
        <template #append>
            <el-button :icon="Search" @click="get" />
        </template>
    </el-input>
    <div id="container"></div>
</template>

<script setup lang="ts">
import AMapLoader from "@amap/amap-jsapi-loader";
import { Search } from '@element-plus/icons-vue'
import { onMounted, ref } from 'vue'


declare const window: any

const props = defineProps(['Lng', "Lat"])
const emit = defineEmits(['getLngLat'])
let searchinput = ref('')

let map: any = null;
let marker: any = null
let aMap: any = null

const initAMap = () => {
    window._AMapSecurityConfig = {
        securityJsCode: '2378cfdd319470ed66d1cbcde1c68780',
    }
    AMapLoader.load({
        key: "6f0d9ce18d7b10d3ceadf40372767f41", // 申请好的Web端开发者Key，首次调用 load 时必填
        version: "2.0", // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
        plugins: ["AMap.Scale", "AMap.PlaceSearch"], //需要使用的的插件列表，如比例尺'AMap.Scale'，支持添加多个如：['...','...']
    }).then((AMap) => {
        aMap = AMap
        map = new AMap.Map("container", {
            // 设置地图容器id
            viewMode: "2D", // 是否为3D地图模式
            zoom: 11, // 初始化地图级别
            center: [104.066422, 30.656804], // 初始化地图中心点位置
        });
        if (props.Lng && props.Lat) {
            marker = new AMap.Marker({
                icon: "//a.amap.com/jsapi_demos/static/demo-center/icons/poi-marker-red.png",
                position: [props.Lng, props.Lat],
                offset: new AMap.Pixel(-13, -30)
            });
            marker.setMap(map);
        }

        map.on('click', (e: any) => {
            marker?.setMap(null);
            marker = new AMap.Marker({
                icon: "//a.amap.com/jsapi_demos/static/demo-center/icons/poi-marker-red.png",
                position: [e.lnglat.getLng(), e.lnglat.getLat()],
                offset: new AMap.Pixel(-13, -30)
            });
            marker.setMap(map);
            emit('getLngLat', { Lng: e.lnglat.getLng(), Lat: e.lnglat.getLat() })
        });
        
    }).catch(e => {
    });
}


const get = () => {

    aMap.plugin('AMap.PlaceSearch', function () {
        var placeSearch = new aMap.PlaceSearch({
            city: "成都", //城市
            type: "", //数据类别
            pageSize: 10, //每页结果数,默认10
            pageIndex: 1, //请求页码，默认1
            extensions: "base" //返回信息详略，默认为base（基本信息）
        });

        placeSearch.search(searchinput.value, function (status: string, result: any) {
            // 查询成功时，result即对应匹配的POI信息
            var pois = result.poiList.pois;
            for (var i = 0; i < pois.length; i++) {
                var poi = pois[i];
                var marker = [];
                marker[i] = new aMap.Marker({
                    position: poi.location,   // 经纬度对象，也可以是经纬度构成的一维数组[116.39, 39.9]
                    title: poi.name
                });
                // 将创建的点标记添加到已有的地图实例：
                map.add(marker[i]);
            }
            map.setFitView();
        });
    });


}


onMounted(() => {
    initAMap()
})
</script>
<style scoped lang="scss">
#container {
    padding: 0px;
    margin: 0px;
    width: 100%;
    height: 300px;

}
</style>
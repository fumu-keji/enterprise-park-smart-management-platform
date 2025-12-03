<template>
  <div class="location-bar" :style="setCoordinateAttrStyle">
    <span>经度:{{ longitude }}</span>
    <span>经度:{{ latitude }}</span>
    <span>海拔：{{ elecHeight }}m</span>
    <span>方向：{{ heading }}°</span>
    <span>俯仰角：{{ pitch }}°</span>
    <span>视高：{{ altHeight }}m</span>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
const props = defineProps({
  coordinateAttr: {
    type: Object,
    require: true
  }
});
// 当前工具栏的偏移量
const setCoordinateAttrStyle = computed(() => {
  const left = props.coordinateAttr.left;
  const bottom = props.coordinateAttr.bottom;
  return { left: left ? `${left}%` : "", bottom: bottom ? `${bottom}%` : "" };
});
// 初始化经纬度操作栏
function initCoordinateControl(parentViewer) {
  window.viewer = parentViewer;
  let handler = new Cesium.ScreenSpaceEventHandler(
    window.viewer.scene.canvas
  );
  handler.setInputAction(e => {
    //刷新状态栏
    refreshCoordinateControl(e);
  }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
}
const longitude = ref(0);
const latitude = ref(0);
const elecHeight = ref(0);
const heading = ref(0);
const pitch = ref(0);
const altHeight = ref(0);
//刷新状态栏
function refreshCoordinateControl(e) {
  let camera = window.viewer.camera;
  let scene = window.viewer.scene;
  let cartesian = camera.pickEllipsoid(
    e.endPosition,
    scene.globe.ellipsoid
  );
  if (cartesian) {
    let cartographic = scene.globe.ellipsoid.cartesianToCartographic(cartesian);
    //经度
    longitude.value = Cesium.Math.toDegrees(cartographic.longitude).toFixed(6);
    //纬度
    latitude.value = Cesium.Math.toDegrees(cartographic.latitude).toFixed(6);
    //视高
    altHeight.value = camera.positionCartographic.height.toFixed(2);
    //海拔
    let UnElecHeight = scene.globe.getHeight(cartographic) == undefined;
    elecHeight.value = scene.globe.getHeight(cartographic);
    elecHeight.value = elecHeight.value && elecHeight.value.toFixed(2);
    elecHeight.value = UnElecHeight ? "0" : elecHeight.value;
    //方向
    heading.value = Cesium.Math.toDegrees(camera.heading).toFixed(2);
    //倾斜角度
    pitch.value = Cesium.Math.toDegrees(camera.pitch).toFixed(2);
  }
}
defineExpose({
  initCoordinateControl
});
</script>

<style lang="less" scoped>
.location-bar {
  position: absolute;
  padding: 5px 0 6px 10px;
  font-size: 10px;
  color: #e9e9e9;
  background-color: rgba(0, 0, 0, 0.4);
  span {
    margin-right: 10px;
  }
}
</style>

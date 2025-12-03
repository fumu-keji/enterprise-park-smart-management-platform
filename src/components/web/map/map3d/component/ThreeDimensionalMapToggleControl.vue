<template>
  <div id="threed-map-toggle-container" :style="mapToggleStyle">
    <div class="map-type">
      <div class="map-type-card normal" @click="changeBaseLayerType('SL')">
        <span>矢量</span>
      </div>
      <div class="map-type-card earth" @click="changeBaseLayerType('DX')">
        <span>地形</span>
      </div>
      <div class="map-type-card panorama" @click="changeBaseLayerType('YX')">
        <span>影像</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
const props = defineProps({
  mapToggleAttr: {
    type: Object,
    require: true
  },
});
// 当前工具栏的偏移量
const mapToggleStyle = computed(() => {
  const right = props.mapToggleAttr.right;
  const bottom = props.mapToggleAttr.bottom;
  return { right: right ? `calc(${right}% - 15px)` : "", bottom: bottom ? `calc(${bottom}% - 10px)` : "" };
});
onMounted(() => {
  const container = document.getElementById("threed-map-toggle-container");
  if (container) {
    container.onmouseenter = function () {
      container.classList.add("expand");
    };
    container.onmouseleave = function () {
      container.classList.remove("expand");
    };
  }
});

function changeBaseLayerType(type) {
  switch (type) {
    case "SL":
      window.viewer.imageryLayers.get(1).show = false;
      window.viewer.imageryLayers.get(2).show = false;
      window.viewer.imageryLayers.get(3).show = true;
      window.viewer.imageryLayers.get(4).show = true;
      window.viewer.imageryLayers.get(5).show = false;
      window.viewer.imageryLayers.get(6).show = false;
      break;
    case "DX":
      window.viewer.imageryLayers.get(1).show = false;
      window.viewer.imageryLayers.get(2).show = false;
      window.viewer.imageryLayers.get(3).show = false;
      window.viewer.imageryLayers.get(4).show = false;
      window.viewer.imageryLayers.get(5).show = true;
      window.viewer.imageryLayers.get(6).show = true;
      break;
    case "YX":
      window.viewer.imageryLayers.get(1).show = true;
      window.viewer.imageryLayers.get(2).show = true;
      window.viewer.imageryLayers.get(3).show = false;
      window.viewer.imageryLayers.get(4).show = false;
      window.viewer.imageryLayers.get(5).show = false;
      window.viewer.imageryLayers.get(6).show = false;
      break;
    default:
      break;
  }
}
defineExpose({
  changeBaseLayerType
});
</script>

<style lang="less" scoped>
#threed-map-toggle-container {
  position: absolute;
  width: 300px;
  height: 80px;
}
.map-type {
  width: 110px;
  height: 80px;
  transition-property: width, background-color;
  transition-duration: 0.4s;
  background-color: rgba(255, 255, 255, 0);
  cursor: pointer;
  .map-type-card {
    height: 60px;
    width: 86px;
    position: absolute;
    top: 10px;
    border-radius: 2px;
    border: 1px solid rgba(153, 153, 153, 0.42);
    background: url(../../../../../assets/image/mapType.png) no-repeat 0 0;
    background-size: 86px 240px;
    box-sizing: border-box;
    transition-property: right;
    transition-duration: 0.4s;
    span {
      position: absolute;
      bottom: 0;
      right: 0;
      display: inline-block;
      padding: 3px 3px 2px 4px;
      font-size: 12px;
      height: 12px;
      line-height: 12px;
      color: #fff;
      background-color: #999;
      border-top-left-radius: 2px;
    }
  }
  .map-type-card:hover span {
    background-color: #3385ff;
  }
  .normal {
    background-position: 0 0;
    right: 25px;
    z-index: 1;
  }
  .earth {
    background-position: 0 -81px;
    right: 20px;
    z-index: 2;
  }
  .panorama {
    background-position: 0 -161px;
    right: 15px;
    z-index: 3;
  }
}
.expand .map-type {
  .map-type-card {
    border: 1px solid rgba(255, 255, 255, 0);
  }
  .normal {
    right: 198px;
  }
  .earth {
    right: 106px;
  }
}
</style>

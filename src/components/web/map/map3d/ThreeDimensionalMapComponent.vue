<template>
  <div class="three-dimensional-container">
    <div ref="result" id="profileAnalysis-result" style="display: none" />
    <!-- 地图容器 -->
    <div class="map-container" :id="getMapId" />
    <!-- 工具栏 -->
    <three-dimensional-map-toolbar-control
      ref="toolbarControl"
      :toolBarAttr="toolBarAttr"
    />
    <!-- 切换底图栏 -->
    <three-dimensional-map-toggle-control
      v-if="mapToggleAttr.show"
      :mapToggleAttr="mapToggleAttr"
    />
    <!-- 坐标缩放等其他工具栏 -->
    <three-dimensional-map-other-control
      ref="otherControl"
      v-if="coordinateAttr.show"
      :coordinateAttr="coordinateAttr"
    />
  </div>
</template>

<script setup>
import { TDConfig, THREE_VIEWER_COMMON_OPTIONS, DATA_MODEL_LIST } from "@/config/pageDesign/mapConfig";
import { generateShortStr } from "@/utils/functionUtil";
import { threeMapHooks } from "./map3dHooks/threeMapHooks";
import { computed, onMounted, ref } from "vue";
import ThreeDimensionalMapOtherControl from "./component/ThreeDimensionalMapOtherControl.vue";
import ThreeDimensionalMapToggleControl from "./component/ThreeDimensionalMapToggleControl.vue";
import ThreeDimensionalMapToolbarControl from "./component/ThreeDimensionalMapToolbarControl.vue";
// 天地图相关配置
const tdtUrl = "https://t{s}.tianditu.gov.cn/";
const subdomains = ["0", "1", "2", "3", "4", "5", "6", "7"];
const tdtToken = TDConfig.TIAN_MAP_URL.token;

const props = defineProps({
  mapAttribute: {
    type: Object,
    require: true
  },
  defaultModelId: {
    type: String,
    default: ""
  }
});
const emit = defineEmits(["monolithicLayerClick", "markPointClick", "mounted"]);
const getMapId = computed(() => {
  return `map-${generateShortStr()}`;
});
const commonOptions = computed(() => {
  return THREE_VIEWER_COMMON_OPTIONS;
});
const toolBarAttr = computed(() => {
  return props.mapAttribute.toolBarAttr;
});
const mapToggleAttr = computed(() => {
  return props.mapAttribute.mapToggleAttr;
});
const coordinateAttr = computed(() => {
  return props.mapAttribute.coordinateAttr;
});
//获取hooks函数
const {
  set3DMapCameraInfo,
  add3DMapLayer,
  addWmsLayer,
  addWmtsLayer,
  addVertorLayer,
  getLayerByTypeAndLayerName,
  delete3DMapLayer,
  clear3DMapLayer,
  add3DModel,
  delete3DModel,
  focus3DMapLayer,
  focus3DModel,
  add3DMapMarkPoint,
  delete3DMapMarkPoint,
  add3DMonolithicLayer,
} = threeMapHooks();

onMounted(() => {
  initMap();
});

const otherControl = ref(null);
const toolbarControl = ref(null);
// 初始化地图
function initMap() {
  let option = {
    baseLayerPicker: false,
    shouldAnimate: true,
    // 避免cesium使用默认底图
    imageryProvider: new Cesium.SingleTileImageryProvider(
      {
        url: createColorCanvas("#FFF"),
        rectangle: Cesium.Rectangle.fromDegrees(-180.0, -90.0, 180.0, 90.0)
      }
    )
  };
  // 配置地形
  if (props.mapAttribute.showTerrain) {
    option.terrainProvider = Cesium.createWorldTerrain({
      requestWaterMask: false,
      requestVertexNormals: true
    });
    option.terrainExaggeration = props.mapAttribute.terrainExaggeration;
  }
  window.viewer = new Cesium.Viewer(
    getMapId.value,
    Object.assign(commonOptions.value, option)
  );
  if (Cesium.FeatureDetection.supportsImageRenderingPixelated()) {
    // 判断是否支持图像渲染像素化处理
    window.viewer.resolutionScale = window.devicePixelRatio;
  }
  // 隐藏cesium的logo
  window.viewer.cesiumWidget.creditContainer.style.display = "none";
  // 是否开启抗锯齿
  window.viewer.scene.postProcessStages.fxaa.enabled = true;
  window.viewer.scene.backgroundColor = Cesium.Color.TRANSPARENT;
  window.viewer.scene.globe.baseColor = Cesium.Color.TRANSPARENT;
  // 开启深度检测
  window.viewer.scene.globe.depthTestAgainstTerrain = true;
  // 取消双击事件
  window.viewer.cesiumWidget.screenSpaceEventHandler.removeInputAction(
    Cesium.ScreenSpaceEventType.LEFT_DOUBLE_CLICK
  );
  if (coordinateAttr.value.show) {
    otherControl.value.initCoordinateControl(window.viewer);
  }
  toolbarControl.value.initToolBarControl();
  window.viewer.scene.globe.show = true;
  // 设置最近视距
  window.viewer.scene.screenSpaceCameraController.minimumZoomDistance = props.mapAttribute.minimumZoomDistance || 1; // 单位为米
  // 设置最远视距
  window.viewer.scene.screenSpaceCameraController.maximumZoomDistance = props.mapAttribute.maximumZoomDistance || Number.POSITIVE_INFINITY; // 单位为米
  // 加载模型和图层数据
  loadModelsAndLayers();
  // 初始化视角
  initViewLocal();
  //初始化事件
  initMapEvent();
  emit("mounted");
}
// 创建一个纯色canvas
function createColorCanvas(color) {
  let canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  let ctx = canvas.getContext("2d");
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  return canvas.toDataURL();
}
// 加载模型和图层
function loadModelsAndLayers() {
  // 天地图影像图层
  addTDTLayer("img_w");
  addTDTLayer("cia_w");
  // 天地图矢量图层
  addTDTLayer("vec_w");
  addTDTLayer("cva_w");
  window.viewer.imageryLayers.get(3).show = false;
  window.viewer.imageryLayers.get(4).show = false;
  // 天地图地形图层
  addTDTLayer("ter_w");
  addTDTLayer("cta_w");
  window.viewer.imageryLayers.get(5).show = false;
  window.viewer.imageryLayers.get(6).show = false;
  if (!props.mapAttribute.defaultModel) { return; }
  let defaultModelData = DATA_MODEL_LIST.find(item => item.value === props.mapAttribute.defaultModel);
  add3DModel(defaultModelData.url, defaultModelData.value, defaultModelData.defaultHeight);
}
function addTDTLayer(type) {
  var imageryProvider = new Cesium.UrlTemplateImageryProvider({
    url: tdtUrl + `DataServer?T=${type}&x={x}&y={y}&l={z}&tk=` + (props.mapAttribute.baseLayerToken || tdtToken),
    subdomains,
    tilingScheme: new Cesium.WebMercatorTilingScheme(),
    maximumLevel: 18
  });
  // 将ImageryProvider添加到viewer.imageryLayers中
  window.viewer.imageryLayers.addImageryProvider(imageryProvider);
}
// 初始化视角
function initViewLocal() {
  let x = props.mapAttribute.defaultX;
  let y = props.mapAttribute.defaultY;
  let z = props.mapAttribute.defaultZ;
  let roll = props.mapAttribute.defaultRoll;
  let pitch = props.mapAttribute.defaultPitch;
  let heading = props.mapAttribute.defaultHeading;
  set3DMapCameraInfo(x, y, z, roll, pitch, heading);
}
let markPointHandler = ref(null);
let monolithicHandler = ref(null);
function initMapEvent() {
  // 设置左键图标点击的事件
  if (!markPointHandler.value) {
    markPointHandler.value = new Cesium.ScreenSpaceEventHandler(window.viewer.scene.canvas);
  }
  markPointHandler.value.setInputAction(move => {
    let pickObj = window.viewer.scene.pick(move.position);
    // 点击
    if (Cesium.defined(pickObj) && Cesium.defined(pickObj.id) && pickObj.id.tag === "3dMarkPoint") {
      emit("markPointClick", pickObj.id);
    }
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  // 添加单体化图层 鼠标事件
  if (!monolithicHandler.value) {
    monolithicHandler.value = new Cesium.ScreenSpaceEventHandler(window.viewer.scene.canvas);
  }
  let moveSelected, clickSelected, primitive, color, r, attribute;
  monolithicHandler.value.setInputAction(move => {
    let pick = window.viewer.scene.pick(move.endPosition);
    if (Cesium.defined(pick) && Cesium.defined(pick.id)) {
      if (pick.id === moveSelected) { return; }
      Cesium.defined(moveSelected)
        && (((attribute = primitive.getGeometryInstanceAttributes(
          moveSelected
        )).color = color),
        (attribute.show = r),
        (moveSelected = void 0),
        (primitive = void 0),
        (color = void 0),
        (r = void 0));
    }
    Cesium.defined(pick)
      && Cesium.defined(pick.primitive)
      && Cesium.defined(pick.id)
      && Cesium.defined(pick.primitive.getGeometryInstanceAttributes)
      ? ((moveSelected = pick.id),
      (primitive = pick.primitive),
      (attribute = primitive.getGeometryInstanceAttributes(moveSelected)),
      (color = attribute.color),
      (r = attribute.show),
      window.viewer.scene.invertClassification
        || (attribute.color = [91, 181, 205, 128]),
      (attribute.show = [1]))
      : Cesium.defined(moveSelected)
      && (((attribute = primitive.getGeometryInstanceAttributes(
        moveSelected
      )).color = color),
      (attribute.show = r),
      (moveSelected = void 0),
      (primitive = void 0),
      (color = void 0));
  }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

  // 设置左键点击的popup事件
  monolithicHandler.value.setInputAction(move => {
    let pickObj = window.viewer.scene.pick(move.position);
    // 点击
    if (
      Cesium.defined(pickObj)
      && Cesium.defined(pickObj.primitive)
      && Cesium.defined(pickObj.id)
      && Cesium.defined(pickObj.primitive.getGeometryInstanceAttributes)
    ) {
      clickSelected = pickObj.id;
      emit("monolithicLayerClick", clickSelected);
    } else {
      Cesium.defined(clickSelected) && (clickSelected = void 0);
    }
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
}

//往外暴露方法
defineExpose({
  set3DMapCameraInfo,
  add3DMapLayer,
  addWmsLayer,
  addWmtsLayer,
  addVertorLayer,
  getLayerByTypeAndLayerName,
  delete3DMapLayer,
  clear3DMapLayer,
  add3DModel,
  delete3DModel,
  focus3DMapLayer,
  focus3DModel,
  add3DMapMarkPoint,
  delete3DMapMarkPoint,
  add3DMonolithicLayer,
});
</script>

<style lang="less" scoped>
.three-dimensional-container {
  position: absolute;
  left: 0px;
  right: 0;
  top: 0;
  bottom: 0;
  background-position: center center;
  background-repeat: no-repeat;
  background-size: cover;
  overflow: hidden;
  #profileAnalysis-result {
    width: 500px;
    height: 400px;
    position: absolute;
    left: 0;
    top: 0;
    z-index: 2;
  }
  .map-container {
    width: 100%;
    height: 100%;
  }
}
</style>
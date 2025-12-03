<template>
  <div class="web-toolbar-panel" :style="toolbarStyle">
    <template v-for="(item, index) in toolbarItem">
      <el-dropdown
        trigger="click"
        size="small"
        v-if="setButtonVisable(item.type)"
        :key="index"
        :disabled="item.type !== 'draw'"
        @command="drawClick"
      >
        <div class="bar-item" @click="handleOnClick(item.type)">
          <div class="tool-icon" :class="item.icon"></div>
          <div class="tool-name">{{ item.name }}</div>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="point">
              <i class="fmy-mapDropPoint" />
              点
            </el-dropdown-item>
            <el-dropdown-item command="line">
              <i class="fmy-mapDropLine" />
              线
            </el-dropdown-item>
            <el-dropdown-item command="polygon">
              <i class="fmy-mapDropPlane" />
              面
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </template>
    <!-- 限高分析 -->
    <transition name="el-zoom-in-top">
      <div v-show="height.show" class="infoview">
        <el-row :gutter="15">
          <span style="color: #fff">提示：单击绘制，右击结束绘制</span>
        </el-row>
        <el-row :gutter="15">
          <span class="label_text">初始高度： </span>
          <span class="label_text"> {{ height.modelHeight }} 米</span>
        </el-row>
        <el-row :gutter="15">
          <el-col>
            <el-slider
              :show-tooltip="false"
              v-model="height.modelHeight"
              :max="height.maxHeight"
            >
            </el-slider>
          </el-col>
        </el-row>
        <el-row :gutter="15">
          <span class="label_text">限制高度： </span>
          <span class="label_text"> {{ height.drawHeight }} 米</span>
        </el-row>
        <el-row :gutter="15">
          <el-col>
            <el-slider
              :show-tooltip="false"
              v-model="height.drawHeight"
              :max="height.maxHeight - height.modelHeight"
            >
            </el-slider>
          </el-col>
        </el-row>
        <el-row :gutter="15">
          <el-button size="small" @click="heightAnalysis">开始绘制</el-button>
          <el-button size="small" @click="clearClick">关闭</el-button>
        </el-row>
      </div>
    </transition>
    <!-- 淹没分析面板 -->
    <transition name="el-zoom-in-top">
      <div v-show="flood.show" class="infoview">
        <el-row :gutter="15">
          <span style="color: #fff">提示：单击绘制，右击结束绘制</span>
        </el-row>
        <el-row :gutter="15">
          <div class="info_item">
            <span class="label_text">最大高度：</span>
            <el-input
              class="num_input"
              size="small"
              disabled
              v-model="flood.maxWaterHeight"
            >
              <template #append>米</template>
            </el-input>
          </div>
          <div class="info_item">
            <span class="label_text">最小高度：</span>
            <el-input
              class="num_input"
              size="small"
              disabled
              v-model="flood.minWaterHeight"
            >
              <template #append>米</template>
            </el-input>
          </div>
          <div class="info_item">
            <span class="label_text">预警高度：</span>
            <el-input
              class="num_input"
              size="small"
              v-model="flood.warningWaterHeight"
            >
              <template #append>米</template>
            </el-input>
          </div>
          <div class="info_item">
            <span class="label_text">淹没速度：</span>
            <el-input class="num_input" size="small" v-model="flood.speed">
              <template #append>m/s</template>
            </el-input>
          </div>
          <div class="info_item">
            <span class="label_text">实时高度：</span>
            <el-input
              class="num_input"
              size="small"
              disabled
              v-model="flood.waterHeight"
            >
              <template #append>米</template>
            </el-input>
          </div>
        </el-row>
        <el-row :gutter="15">
          <el-button
            size="small"
            @click="drawWaterExtent"
            :disabled="flood.isDraw"
            >绘制</el-button
          >
          <el-button
            size="small"
            @click="induationAnalysis"
            :disabled="!flood.isDraw"
            >分析</el-button
          >
          <el-button size="small" @click="clearWaterAllEntities"
            >关闭</el-button
          >
        </el-row>
      </div>
    </transition>
    <!--开挖裁剪分析面板 -->
    <transition name="el-zoom-in-top">
      <div v-show="clipModel.show" class="infoview">
        <el-row>
          <span style="color: #fff">提示：单击绘制，右击结束绘制</span>
        </el-row>
        <el-row style="margin: 8px 0">
          <el-col :span="10">
            <span>开挖深度：</span>
          </el-col>
          <el-col :span="14">
            <el-input-number
              size="small"
              v-model="clipModel.digHeight"
              controls-position="right"
              :min="1"
            ></el-input-number>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-button
              size="small"
              @click="clipModelAnalysis('excavateTerrain')"
            >
              开挖
            </el-button>
          </el-col>
          <el-col :span="8">
            <el-button size="small" @click="clipModelAnalysis('digUp')">
              裁剪
            </el-button>
          </el-col>
          <el-col :span="8">
            <el-button size="small" @click="clearClick">关闭 </el-button>
          </el-col>
        </el-row>
      </div>
    </transition>
    <!-- 可视域分析 -->
    <transition name="el-zoom-in-top">
      <div v-show="field.show" class="infoview">
        <el-row style="height: 38px; line-height: 38px">
          <el-col :span="6">视锥水平张角</el-col>
          <el-col :span="18">
            <el-slider
              v-model="field.horizontal.default"
              input-size="small"
              :min="field.horizontal.mini"
              :max="field.horizontal.max"
              show-input
              @change="changeHorizontalAngle"
            ></el-slider>
          </el-col>
        </el-row>
        <el-row style="height: 38px; line-height: 38px">
          <el-col :span="6">视锥垂直张角</el-col>
          <el-col :span="18">
            <el-slider
              v-model="field.vertical.default"
              input-size="small"
              :min="field.vertical.mini"
              :max="field.vertical.max"
              show-input
              @change="changeVerticalAngle"
            >
            </el-slider>
          </el-col>
        </el-row>
        <el-row style="height: 38px; line-height: 38px">
          <span>提示：点击鼠标左键选择起点，点击鼠标右键结束选择。</span>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-button size="small" @click="fieldAnalysis"
              >添加可视域</el-button
            >
          </el-col>
          <el-col :span="16">
            <el-button size="small" @click="clearClick">关闭</el-button>
          </el-col>
        </el-row>
      </div>
    </transition>
  </div>
</template>
<script setup>
import { THREE_TOOLBAR_OPTION_ITEM } from "@/config/pageDesign/mapConfig";
import { PolylineGraphic, PolygonGraphic, HeightGraphic } from "../common/graphic";
import { threeMapAnalysisHooks } from "../map3dHooks/threeMapAnalysisHooks";
import { floodAnalysisHooks } from "../map3dHooks/floodAnalysisHooks";
import { excavateTerrain } from "../common/excavateTerrain";
import { digUp } from "../common/digUp";
import ViewShedStage from "../common/viewShedStage";
import { computed, ref, nextTick } from "vue";
const graphics = [];
const measureManager = [];
const color = Cesium.Color.fromCssColorString("rgba(247,224,32,0.6)");

const props = defineProps({
  toolBarAttr: {
    type: Object,
    require: true
  }
});
const toolbarItem = computed(() => {
  return THREE_TOOLBAR_OPTION_ITEM;
});
// 判断清除按钮是否显示
const hasClearAllButton = computed(() => {
  const toolBarAttr = props.toolBarAttr;
  return toolBarAttr.length
    || toolBarAttr.area
    || toolBarAttr.height
    || toolBarAttr.clipModelAnalysis
    || toolBarAttr.profileAnalysis
    || toolBarAttr.heightAnalysis
    || toolBarAttr.visualAnalysis;
});
// 当前工具栏的偏移量
const toolbarStyle = computed(() => {
  const right = props.toolBarAttr.right;
  const top = props.toolBarAttr.top;
  return { right: right ? `${right}%` : "", top: top ? `${top}%` : "" };
});
//事件对象
const handler = ref(null);
const positions = ref([]);

//淹没分析相关hooks
const {
  flood,
  initFloodAnalysisHandler,
  drawWaterExtent,
  induationAnalysis,
  clearWaterAllEntities,
} = floodAnalysisHooks();

//其他分析相关hooks
const {
  visual,
  height,
  profile,
  getPosition,
  drawDynamicLine,
  drawDynamicPolygon,
  drawPoint,
  terminateShape,
  cartesian2WGS84,
  profileAnalyse,
  analysisVisible,
  heightMeasureHandler
} = threeMapAnalysisHooks();

// 设置toolbar按钮是否显示
function setButtonVisable(type) {
  if (type === "clear") {
    return hasClearAllButton.value;
  } else {
    return props.toolBarAttr[type];
  }
}
// 移除多个entity实体
function removeEntities(entities) {
  for (let index = 0; index < entities.length; index++) {
    window.viewer.entities.remove(entities[index]);
  }
  entities = [];
}
// 初始化工具栏
function initToolBarControl() {
  handler.value = new Cesium.ScreenSpaceEventHandler(window.viewer.scene.canvas);
  initFloodAnalysisHandler();
}
let functionObj = {
  lengthClick,
  areaClick,
  heightClick,
  drawClick,
  clipModelAnalysisClick,
  profileAnalysisClick,
  heightAnalysisClick,
  floodAnalysisClick,
  visualAnalysisClick,
  fieldAnalysisClick,
  clearClick
};
// 按钮点击
function handleOnClick(type) {
  if (type !== "clear") {
    clearClick();
  }
  functionObj[`${type}Click`](type);
}
// 距离量算
function lengthClick(isAddLabel = true) {
  if (window.graphicManager) {
    stopDraw();
    return;
  }
  handler.value.setInputAction(e => {
    if (!Cesium.defined(window.graphicManager)) {
      return;
    }
    const cartesian = window.viewer.scene.pickPosition(e.position);
    if (cartesian) {
      window.graphicManager.pushNode(cartesian);
    }
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  handler.value.setInputAction(e => {
    if (!Cesium.defined(window.graphicManager)) {
      return;
    }
    const cartesian = window.viewer.scene.pickPosition(e.endPosition);
    if (!cartesian) {
      return;
    }
    if (window.graphicManager.positions.length > 1) {
      window.graphicManager.popNode();
    }
    if (window.graphicManager.positions.length > 0) {
      window.graphicManager.pushNode(cartesian);
    }
  }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
  handler.value.setInputAction(() => {
    stopDraw();
  }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);
  window.graphicManager = new PolylineGraphic(window.viewer, {
    positions: positions.value,
    material: color,
    width: 3,
    clampToGround: true
  }, isAddLabel);
}
// 面积量算
function areaClick(isAddLabel = true) {
  if (window.graphicManager) {
    stopDraw();
    return;
  }
  handler.value.setInputAction(e => {
    if (!Cesium.defined(window.graphicManager)) {
      return;
    }
    const cartesian = window.viewer.scene.pickPosition(e.position);
    if (cartesian) {
      window.graphicManager.pushNode(cartesian);
    }
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  handler.value.setInputAction(e => {
    if (!Cesium.defined(window.graphicManager)) {
      return;
    }
    const cartesian = window.viewer.scene.pickPosition(e.endPosition);
    if (!cartesian) {
      return;
    }
    if (window.graphicManager.positions.length > 1) {
      window.graphicManager.popNode();
    }
    if (window.graphicManager.positions.length > 0) {
      window.graphicManager.pushNode(cartesian);
    }
  }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
  handler.value.setInputAction(() => {
    stopDraw();
  }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);
  window.graphicManager = new PolygonGraphic(window.viewer, {
    hierarchy: positions.value,
    material: color,
    width: 3,
    heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
  }, isAddLabel);
}
// 高度量算
function heightClick() {
  if (window.graphicManager) {
    stopDraw();
    return;
  }
  handler.value.setInputAction(e => {
    if (!Cesium.defined(window.graphicManager)) {
      return;
    }
    const pixel = e.position;
    window.graphicManager.popNode();
    heightMeasureHandler(pixel);
    if (window.graphicManager.positions.length === 2) {
      stopDraw();
    }
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  handler.value.setInputAction(e => {
    if (!Cesium.defined(window.graphicManager)) {
      return;
    }
    const cartesian = window.viewer.scene.pickPosition(e.endPosition);
    if (!cartesian) {
      return;
    }
    if (window.graphicManager.positions.length > 1) {
      window.graphicManager.popNode();
    }
    if (window.graphicManager.positions.length > 0) {
      window.graphicManager.pushNode(cartesian);
    }
  }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
  handler.value.setInputAction(() => {
    stopDraw();
  }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);
  window.graphicManager = new HeightGraphic(window.viewer, {
    positions: positions.value,
    material: color,
    width: 3
  });
}
// 标绘
function drawClick(type) {
  if (!type) {
    return;
  }
  if (type === "point") {
    handler.value.setInputAction(clickEvent => {
      let position = getPosition(clickEvent.position);
      window.viewer.entities.add({
        position: position,
        point: {
          pixelSize: 12,
          color: Cesium.Color.fromCssColorString("rgba(247,224,32,0.6)"),
        }
      });
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  } else if (type === "line") {
    lengthClick(false);
  } else if (type === "polygon") {
    areaClick(false);
  }
}
//笛卡尔坐标系转经纬度
function cartesian3ToWGS84(position) {
  var xyz = new Cesium.Cartesian3(position.x, position.y, position.z);
  let ellipsoid = window.viewer.scene.globe.ellipsoid;
  let cartographic = ellipsoid.cartesianToCartographic(xyz);
  return {
    lat: Cesium.Math.toDegrees(cartographic.latitude).toFixed(6),
    lng: Cesium.Math.toDegrees(cartographic.longitude).toFixed(6),
    alt: window.viewer.scene.globe.getHeight(cartographic).toFixed(6),
  };
}
// 清除绘制
function stopDraw() {
  if (window.graphicManager === undefined) {
    return;
  }
  window.graphicManager.stopEdit();
  graphics.push(window.graphicManager.entity);
  if (!window.graphicManager.isAddLabel && window.graphicManager.area !== undefined) {
    let coordinates = [];
    positions.value.forEach(item => {
      let coor = cartesian3ToWGS84(item);
      coordinates.push(Number(coor.lng), Number(coor.lat), Number(coor.alt));
    });
    // 首尾闭合
    coordinates.push(coordinates[0], coordinates[1], coordinates[2]);
    console.clear();
    console.log("当前绘制面坐标数据为:" + coordinates);
  }
  positions.value = [];
  measureManager.push(window.graphicManager);
  window.graphicManager = null;
}
// 挖空裁剪按分析按钮点击
const clipModel = ref({
  show: false,
  tiles: [],
  // 挖掘高度
  digHeight: 10,
  pointList: [],
  // 动态生成点
  floatingPoint: undefined,
  //挖掘面实体
  polygonEntity: {},
  //点实体
  pointEntiyts: [],
});
function clipModelAnalysisClick() {
  clipModel.value.show = true;
  clipModel.value.tiles = [];
  window.viewer.scene.primitives._primitives.forEach(item => {
    if (item.tag === "addmodel") {
      clipModel.value.tiles.push(item);
    }
  });
}
// 模型挖空裁剪分析
function clipModelAnalysis(type) {
  clipModel.value.pointList = [];
  clipModel.value.tiles.map(item => {
    if (item["clippingPlanes"]) {
      item._clippingPlanes.enabled = false;
      item._clippingPlanes.removeAll();
      item.clippingPlanes.modelMatrix = null;
      item._clippingPlanes._clippingPlanesTexture = null;
      item._clippingPlanes = null;
    }
  });
  window.viewer.entities.removeById("entityDM");
  window.viewer.entities.removeById("entityDMBJ");
  //是否开启抗锯齿
  window.viewer.scene.postProcessStages.fxaa.enabled = true;
  //开启深度检测
  window.viewer.scene.globe.depthTestAgainstTerrain = true;
  // 挖掘过程点实体集合
  const pointList = [];
  handler.value.setInputAction(click => {
    let earthPosition = getPosition(click.position);
    if (Cesium.defined(earthPosition)) {
      pointList.push({ x: earthPosition.x, y: earthPosition.y, z: earthPosition.z });
      if (clipModel.value.pointList.length === 0) {
        clipModel.value.floatingPoint = drawPoint(earthPosition);
        clipModel.value.pointList.push(earthPosition);
        let dynamicPositions = new Cesium.CallbackProperty(() => {
          return new Cesium.PolygonHierarchy(clipModel.value.pointList);
        }, false);
        clipModel.value.polygonEntity = drawDynamicPolygon(dynamicPositions);
      }
      clipModel.value.pointList.push(earthPosition);
      clipModel.value.pointEntiyts.push(drawPoint(earthPosition));
    }
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  handler.value.setInputAction(move => {
    if (Cesium.defined(clipModel.value.floatingPoint)) {
      let newPosition = getPosition(move.endPosition);
      if (Cesium.defined(newPosition)) {
        clipModel.value.floatingPoint.position.setValue(newPosition);
        clipModel.value.pointList.pop();
        clipModel.value.pointList.push(newPosition);
      }
    }
  }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
  handler.value.setInputAction(event => {
    handler.value.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
    handler.value.removeInputAction(Cesium.ScreenSpaceEventType.MOUSE_MOVE);
    if (type === "excavateTerrain") {
      //地表开挖
      new excavateTerrain(window.viewer, { positions: pointList, height: clipModel.value.digHeight }, clipModel.value.tiles);
    } else if (type === "digUp") {
      //地表开挖
      new digUp(window.viewer, { positions: clipModel.value.pointList, height: clipModel.value.digHeight }, clipModel.value.tiles);
    }
    window.viewer.entities.remove(clipModel.value.floatingPoint);
    window.viewer.entities.remove(clipModel.value.polygonEntity);
    clipModel.value.floatingPoint = undefined;
    clipModel.value.polygonEntity = undefined;
    removeEntities(clipModel.value.pointEntiyts);
  }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);
}
// 剖面分析
function profileAnalysisClick() {
  document.getElementById("profileAnalysis-result").style.display = "none";
  profile.value.start = null;
  profile.value.end = null;
  handler.value.setInputAction(clickEvent => {
    if (profile.value.start == null) {
      profile.value.start = window.viewer.scene.pickPosition(
        clickEvent.position
      );
      drawPoint(profile.value.start, "起点");
      handler.value.setInputAction(moveEvent => {
        profile.value.end = window.viewer.scene.pickPosition(
          moveEvent.endPosition
        );
        let dynamicPositions = new Cesium.CallbackProperty(() => {
          return [profile.value.start, profile.value.end];
        }, false);
        drawDynamicLine(dynamicPositions, Cesium.Color.YELLOW, true);
      }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
    } else {
      profile.value.end = window.viewer.scene.pickPosition(
        clickEvent.position
      );
      drawPoint(profile.value.end, "终点");
      handler.value.removeInputAction(
        Cesium.ScreenSpaceEventType.LEFT_CLICK
      );
      handler.value.removeInputAction(
        Cesium.ScreenSpaceEventType.MOUSE_MOVE
      );
      profileAnalyse();
    }
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
}
// 限高分析点击
function heightAnalysisClick() {
  height.value.show = true;
}
function heightAnalysis() {
  height.value.pointList = [];
  handler.value.setInputAction(click => {
    let earthPosition = getPosition(click.position);
    if (Cesium.defined(earthPosition)) {
      if (height.value.pointList.length === 0) {
        height.value.floatingPoint = drawPoint(earthPosition);
        height.value.pointList.push(earthPosition);
        let dynamicPositions = new Cesium.CallbackProperty(() => {
          return new Cesium.PolygonHierarchy(height.value.pointList);
        }, false);
        height.value.polygonEntity
          = drawDynamicPolygon(dynamicPositions);
      }
      height.value.pointList.push(earthPosition);
      height.value.pointEntiyts.push(drawPoint(earthPosition));
    }
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  handler.value.setInputAction(move => {
    if (Cesium.defined(height.value.floatingPoint)) {
      let newPosition = getPosition(move.endPosition);
      if (Cesium.defined(newPosition)) {
        height.value.floatingPoint.position.setValue(newPosition);
        height.value.pointList.pop();
        height.value.pointList.push(newPosition);
      }
    }
  }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
  handler.value.setInputAction(event => {
    removeEntities(height.value.pointEntiyts);
    let positions = [cartesian2WGS84(height.value.pointList[0])];
    // 使用cesium地形获取当前模型的高度
    Cesium.sampleTerrainMostDetailed(
      Cesium.createWorldTerrain(),
      positions
    ).then(updatedPositions => {
      height.value.baseHeight = updatedPositions[0].height; //高程
      terminateShape("height");
    });
    handler.value.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
    handler.value.removeInputAction(Cesium.ScreenSpaceEventType.MOUSE_MOVE);
  }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);
}
// 淹没分析
function floodAnalysisClick() {
  flood.value.show = true;
}
// 通视分析
function visualAnalysisClick() {
  handler.value.setInputAction(click => {
    let earthPosition = getPosition(click.position);
    if (Cesium.defined(earthPosition)) {
      if (visual.value.pointList.length === 0) {
        earthPosition.z += 1.0;
        visual.value.observer = drawPoint(
          earthPosition,
          "观察点"
        );
        visual.value.floatingPoint = drawPoint(earthPosition, "目标点");
        visual.value.pointList.push(earthPosition);
        let dynamicPositions = new Cesium.CallbackProperty(() => {
          return visual.value.pointList;
        }, false);
        visual.value.lineEntity = drawDynamicLine(
          dynamicPositions,
          Cesium.Color.RED,
          false
        );
      }
      visual.value.pointList.push(earthPosition);
      if (visual.value.pointList.length > 2) {
        visual.value.target = drawPoint(
          earthPosition,
          "目标点"
        );
        analysisVisible();
        terminateShape("visual");
        handler.value.removeInputAction(
          Cesium.ScreenSpaceEventType.LEFT_CLICK
        );
        handler.value.removeInputAction(
          Cesium.ScreenSpaceEventType.MOUSE_MOVE
        );
      }
    }
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  handler.value.setInputAction(move => {
    if (Cesium.defined(visual.value.floatingPoint)) {
      let newPosition = getPosition(move.endPosition);
      if (Cesium.defined(newPosition)) {
        visual.value.floatingPoint.position.setValue(newPosition);
        visual.value.pointList.pop();
        visual.value.pointList.push(newPosition);
      }
    }
  }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
}
const field = ref({
  show: false,
  horizontal: {
    //视锥水平张角
    min: 10,
    max: 120,
    default: 90,
  },
  vertical: {
    //视锥垂直张角
    min: 10,
    max: 120,
    default: 60,
  },
  distance: {
    //视锥距离
    min: 100,
    max: 1000,
    default: 200,
  },
  startDrawFlag: false, //是否已确定观察点，开始绘制
  startPointFlag: false, //是否已经选择第一个点
  watchOptions: {
    //视锥绘制器的初始化参数
    viewPosition: null, //观察点位置
    viewPositionEnd: null, //视锥终点位置
    horizontalViewAngle: 90, //水平夹角
    verticalViewAngle: 60, //垂直夹角
    visibleAreaColor: Cesium.Color.GREEN, //可视区域颜色
    invisibleAreaColor: Cesium.Color.RED, //不可视区域颜色
    enabled: true, //阴影贴图是否可用
    softShadows: true, //是否启用柔和阴影
    size: 2048, //每个阴影贴图的大小
  },
  viewShedStage: null,
});
// 可视域分析按钮点击
function fieldAnalysisClick() {
  field.value.show = true;
}
function fieldAnalysis() {
  // 清除可视域分析
  if (field.value.viewShedStage) {
    field.value.viewShedStage.clear();
  }
  field.value.startPointFlag = false;
  field.value.startDrawFlag = true;
  field.value.viewShedStage = null;
  field.value.watchOptions.viewPosition = null;
  field.value.watchOptions.viewPositionEnd = null;
  // 设置鼠标移动监听
  handler.value.setInputAction(movePosition => {
    //如果当前是视锥绘制状态，并且已经选择了观察点，鼠标移动时，视锥更新
    if (field.value.startDrawFlag && field.value.startPointFlag) {
      let endPosition = window.viewer.scene.pickPosition(movePosition.endPosition);
      nextTick(() => {
        field.value.viewShedStage.setViewPositionEnd(endPosition);
        field.value.viewShedStage.update();
      });
    }
  }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
  //设置鼠标点击事件
  handler.value.setInputAction(clickPosition => {
    let cartesian = window.viewer.scene.pickPosition(clickPosition.position);
    startDrawFieldAnalysis(cartesian);
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  //设置鼠标右键点击事件
  handler.value.setInputAction(() => {
    //如果选取了起点，右键时，可视域着色
    field.value.viewShedStage.createPostStage();
    field.value.startPointFlag = false;
    field.value.startDrawFlag = false;
  }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);
}
//选取观察点，开始绘制。@param {Cesium.Cartesian3}
function startDrawFieldAnalysis(position) {
  if (!field.value.startPointFlag && !field.value.startPointFlag) {
    field.value.watchOptions.viewPosition = position;
    field.value.startPointFlag = true;
    field.value.viewShedStage = new ViewShedStage(window.viewer, field.value.watchOptions);
  }
}
function changeHorizontalAngle(val) {
  field.value.viewShedStage.setHorizontalViewAngle(val);
  field.value.viewShedStage.update();
  field.value.viewShedStage.createPostStage();
}
function changeVerticalAngle(val) {
  field.value.viewShedStage.setVerticalViewAngle(val);
  field.value.viewShedStage.update();
  field.value.viewShedStage.createPostStage();
}
// 清除
function clearClick() {
  height.value.show = false;
  flood.value.show = false;
  clipModel.value.show = false;
  field.value.show = false;
  if (flood.value.waterHeightTimeer) {
    clearInterval(flood.value.waterHeightTimeer);
  }
  document.getElementById("profileAnalysis-result").style.display = "none";
  window.viewer.entities.removeAll();
  window.viewer.scene.primitives.remove(height.value.polygonPrimitive);
  if (handler.value) {
    handler.value.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
    handler.value.removeInputAction(Cesium.ScreenSpaceEventType.RIGHT_CLICK);
    handler.value.removeInputAction(Cesium.ScreenSpaceEventType.MOUSE_MOVE);
  }
  for (let m of measureManager) {
    m.remove();
    m.destroy();
  }
  measureManager.splice(0);
  // 清除模型开挖、裁剪
  clipModel.value.tiles.map(item => {
    if (item["clippingPlanes"]) {
      item._clippingPlanes.enabled = false;
      item._clippingPlanes.removeAll();
      item.clippingPlanes.modelMatrix = null;
      item._clippingPlanes._clippingPlanesTexture = null;
      item._clippingPlanes = null;
    }
  });
  // 清除可视域分析
  if (field.value.viewShedStage) {
    field.value.viewShedStage.clear();
  }
  field.value.startPointFlag = false;
  field.value.startDrawFlag = false;
  field.value.viewShedStage = null;
  field.value.watchOptions.viewPosition = null;
  field.value.watchOptions.viewPositionEnd = null;
  clearWaterAllEntities();
}
defineExpose({
  initToolBarControl
});
</script>

<style lang="less" scoped>
.web-toolbar-panel {
  position: absolute;
  z-index: 1000;
  height: 40px;
  background: #ffffff;
  box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.3);
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: space-around;

  :deep(.el-dropdown:nth-child(9)) {
    .bar-item {
      border: none;
    }
  }

  .bar-item {
    display: flex;
    align-items: center;
    width: max-content;
    height: 20px;
    padding: 0 10px;
    color: #666666;
    font-size: 12px;
    border-right: 1px dashed #c6c9d0;
    background-color: #ffffff;
    cursor: pointer;

    .tool-icon {
      font-size: 16px;
    }
  }

  .bar-item:hover > div {
    color: #4497f7;
  }

  .tool-icon {
    margin-right: 5px;
  }

  .draw-end-button {
    position: absolute;
    right: 0px;
    top: 45px;
  }
}

.infoview {
  position: absolute;
  right: 0px;
  top: 45px;
  z-index: 999;
  border-radius: 4px;
  border: 1px solid rgba(128, 128, 128, 0.5);
  color: #fff;
  box-shadow: 0 3px 14px rgb(128 128 128 / 50%);
  background: rgba(0, 0, 0, 0.4);
  padding: 15px 25px;
}

.label_text {
  display: inline-block;
  font-size: 14px;
  color: #fff;
}

.info_item {
  display: flex;
  width: 250px;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;

  .num_input {
    flex: 1;

    :deep(.el-input__inner) {
      background: transparent;
      color: #fff;
    }

    :deep(.el-input-group__append) {
      width: 50px;
      padding: 0;
      text-align: center;
    }
  }
}
</style>
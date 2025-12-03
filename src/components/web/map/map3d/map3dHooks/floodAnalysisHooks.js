import { app } from "@/main";
import { ref } from "vue";
import * as turf from "@turf/turf";
let activeShapePoints = [];
let floatingPoint = undefined;
let activeShape = undefined;

export function floodAnalysisHooks() {
  const AppInstance = app.config.globalProperties;
  const flood = ref({
    show: false,
    isDraw: false,
    maxWaterHeight: 0,
    minWaterHeight: 0,
    warningWaterHeight: 0, // 预警高度
    waterHeight: 0,
    waterHeightShow: false,
    speed: "1",
    waterHeightTimeer: 0,
    tempEntities: []
  });
  const floodAnalysisHandler = ref(null);

  const initFloodAnalysisHandler = () => {
    floodAnalysisHandler.value = new Cesium.ScreenSpaceEventHandler(window.viewer.scene.canvas);
  };
  // 绘制范围
  const drawWaterExtent = () => {
    // 开启深度检测
    window.viewer.scene.globe.depthTestAgainstTerrain = true;
    floodAnalysisHandler.value.setInputAction(event => {
      const earthPosition = viewer.scene.pickPosition(event.position);
      if (Cesium.defined(earthPosition)) {
        if (activeShapePoints.length === 0) {
          floatingPoint = createPoint(earthPosition);
          activeShapePoints.push(earthPosition);
          const dynamicPositions = new Cesium.CallbackProperty(function () {
            return new Cesium.PolygonHierarchy(activeShapePoints);
          }, false);
          activeShape = drawShape(dynamicPositions, Cesium.Color.fromBytes(64, 157, 253, 50));
        }
        activeShapePoints.push(earthPosition);
        flood.value.tempEntities.push(createPoint(earthPosition));
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

    floodAnalysisHandler.value.setInputAction(event => {
      if (Cesium.defined(floatingPoint)) {
        const newPosition = viewer.scene.pickPosition(event.endPosition);
        if (Cesium.defined(newPosition)) {
          floatingPoint.position.setValue(newPosition);
          activeShapePoints.pop();
          activeShapePoints.push(newPosition);
        }
      }
    }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

    floodAnalysisHandler.value.setInputAction(event => {
      activeShapePoints.pop();
      if (activeShapePoints.length < 3) { return; }

      flood.value.tempEntities.push(drawPolyline(activeShapePoints));
      let ploy = drawShape(activeShapePoints, Cesium.Color.fromBytes(64, 157, 253, 20));
      flood.value.tempEntities.push(ploy);
      getAreaHeight(activeShapePoints);

      window.viewer.entities.remove(floatingPoint);
      window.viewer.entities.remove(activeShape);
      floatingPoint = undefined;
      activeShape = undefined;
      floodAnalysisHandler.value.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
      floodAnalysisHandler.value.removeInputAction(Cesium.ScreenSpaceEventType.RIGHT_CLICK);
      floodAnalysisHandler.value.removeInputAction(Cesium.ScreenSpaceEventType.MOUSE_MOVE);
    }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);
  };
  // 获取区域内最大最小高程
  const getAreaHeight = positions => {
    let startP = positions[0];
    let endP = positions[positions.length - 1];
    if (startP.x != endP.x && startP.y != endP.y && startP.z != endP.z) { positions.push(positions[0]); }

    const tempPoints = [];
    for (let i = 0; i < positions.length; i++) {
      var ellipsoid = window.viewer.scene.globe.ellipsoid;
      var cartographic = ellipsoid.cartesianToCartographic(positions[i]);
      var lat = Cesium.Math.toDegrees(cartographic.latitude);
      var lng = Cesium.Math.toDegrees(cartographic.longitude);
      tempPoints.push([lng, lat]);
    }
    var line = turf.lineString(tempPoints);
    var chunk = turf.lineChunk(line, 10, { units: "meters" });

    const tempArray = [];
    chunk.features.forEach(f => {
      f.geometry.coordinates.forEach(c => {
        tempArray.push(Cesium.Cartographic.fromDegrees(c[0], c[1]));
      });
    });
    Cesium.sampleTerrainMostDetailed(Cesium.createWorldTerrain(), tempArray).then(updatedPositions => {
      const max = Math.max.apply(Math, updatedPositions.map(item => { return item.height; }));
      const min = Math.min.apply(Math, updatedPositions.map(item => { return item.height; }));
      flood.value.waterHeight = Math.ceil(min);
      flood.value.minWaterHeight = Math.ceil(min);
      flood.value.maxWaterHeight = Math.ceil(max);
      // 禁用绘制按钮
      flood.value.isDraw = !flood.value.isDraw;
    });
  };
  // 创建点
  const createPoint = worldPosition => {
    const point = window.viewer.entities.add({
      position: worldPosition,
      point: {
        color: Cesium.Color.SKYBLUE,
        pixelSize: 5,
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
      },
    });
    return point;
  };
  // 绘制多边形
  const drawShape = (positionData, mat) => {
    let shape = window.viewer.entities.add({
      polygon: {
        hierarchy: positionData,
        material: mat,
        outline: true,
        outlineColor: Cesium.Color.SKYBLUE,
        outlineWidth: 4,
      }
    });
    return shape;
  };
  // 绘制线
  const drawPolyline = positions => {
    if (positions.length < 1) { return; }

    let startP = positions[0];
    let endP = positions[positions.length - 1];
    if (startP.x != endP.x && startP.y != endP.y && startP.z != endP.z) { positions.push(positions[0]); }

    return window.viewer.entities.add({
      name: "polyline",
      polyline: {
        positions: positions,
        width: 2.0,
        material: Cesium.Color.SKYBLUE,
        clampToGround: true
      }
    });
  };
  // 淹没分析
  const induationAnalysis = () => {
    if (Number(flood.value.warningWaterHeight) < Number(flood.value.minWaterHeight) || Number(flood.value.warningWaterHeight) > Number(flood.value.maxWaterHeight)) {
      AppInstance.$message.warning("预警高度必须在最大高度和最小高度之间");
      return;
    }

    let shape = window.viewer.entities.add({
      polygon: {
        hierarchy: activeShapePoints,
        material: Cesium.Color.fromBytes(64, 157, 253, 20),
        extrudedHeight: Number(flood.value.warningWaterHeight),
        outline: true,
        outlineColor: Cesium.Color.RED,
        outlineWidth: 4,
        // perPositionHeight: true
      }
    });
    flood.value.tempEntities.push(shape);

    flood.value.waterHeightShow = true;
    flood.value.waterHeight = Number(flood.value.minWaterHeight);
    const en = window.viewer.entities.add({
      polygon: {
        hierarchy: activeShapePoints,
        extrudedHeight: new Cesium.CallbackProperty(() => {
          return flood.value.waterHeight;
        }, false),
        material: Cesium.Color.fromBytes(64, 157, 253, 150),
      }
    });
    flood.value.tempEntities.push(en);

    flood.value.waterHeightTimeer = setInterval(() => {
      flood.value.waterHeight += Number(flood.value.speed);

      let l = flood.value.speed.split(".").length > 1 ? flood.value.speed.split(".")[1].length : 0;
      flood.value.waterHeight = Number(flood.value.waterHeight.toFixed(l));
      flood.value.maxWaterHeight = Number(flood.value.maxWaterHeight);
      flood.value.minWaterHeight = Number(flood.value.minWaterHeight);
      if (flood.value.waterHeight > flood.value.maxWaterHeight || flood.value.waterHeight < flood.value.minWaterHeight) {
        clearInterval(flood.value.waterHeightTimeer);
        flood.value.waterHeight = flood.value.waterHeight > flood.value.maxWaterHeight ? flood.value.maxWaterHeight : flood.value.minWaterHeight;
      }

    }, 1000);
  };
  // 清除
  const clearWaterAllEntities = () => {
    if (flood.value.waterHeightTimeer) {
      clearInterval(flood.value.waterHeightTimeer);
    }
    const length = flood.value.tempEntities.length;
    for (let f = 0; f < length; f++) {
      window.viewer.entities.remove(flood.value.tempEntities[f]);
    }
    flood.value.tempEntities = [];
    flood.value.waterHeightShow = false;
    activeShapePoints = [];
    flood.value.warningWaterHeight = 0;
    flood.value.maxWaterHeight = 0;
    flood.value.minWaterHeight = 0;
    flood.value.waterHeight = 0;
    flood.value.speed = 1;
    flood.value.isDraw = !flood.value.isDraw;
    floatingPoint = undefined;
    activeShape = undefined;
    if (floodAnalysisHandler.value) {
      floodAnalysisHandler.value.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
      floodAnalysisHandler.value.removeInputAction(Cesium.ScreenSpaceEventType.RIGHT_CLICK);
      floodAnalysisHandler.value.removeInputAction(Cesium.ScreenSpaceEventType.MOUSE_MOVE);
    }
  };
  return {
    flood,
    initFloodAnalysisHandler,
    drawWaterExtent,
    induationAnalysis,
    clearWaterAllEntities,
  };
}
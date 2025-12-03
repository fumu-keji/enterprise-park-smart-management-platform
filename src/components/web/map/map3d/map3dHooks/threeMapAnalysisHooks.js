import { app } from "@/main";
import { nextTick, ref } from "vue";
import echarts from "@/utils/chartUtils";
let profileChart = null;
const markerEntity = {
  id: "marker",
  name: "图标",
  // position: Cesium.Cartesian3.fromDegrees(116.3, 31.0, 374.74),
  billboard: {
    // 图像地址，URI或Canvas的属性
    image: require("@assets/image/pointImage.png"),
    // 设置颜色和透明度
    color: Cesium.Color.WHITE.withAlpha(1),
    // 高度（以像素为单位）
    height: 50,
    pixelOffset: new Cesium.Cartesian2(-16, -25),
    // 宽度（以像素为单位）
    // width: 50,
    // 逆时针旋转
    rotation: 0,
    // 大小是否以米为单位
    sizeInMeters: false,
    // 相对于坐标的垂直位置
    verticalOrigin: Cesium.VerticalOrigin.CENTER,
    // 相对于坐标的水平位置
    horizontalOrigin: Cesium.HorizontalOrigin.CLAMP_TO_GROUND,
    // 该属性指定标签在屏幕空间中距此标签原点的像素偏移量
    // pixelOffset: new Cesium.Cartesian2(10, 0),
    // 应用于图像的统一比例。比例大于会1.0放大标签，而比例小于会1.0缩小标签。
    scale: 1.0,
    disableDepthTestDistance: 50000,
  },
};

export function threeMapAnalysisHooks() {
  const AppInstance = app.config.globalProperties;
  /**
   * =====通用方法 START=====
   */
  // 获取鼠标点击或移动位置对应的笛卡尔坐标
  const getPosition = position => {
    let cartesian = window.viewer.scene.pickPosition(position);
    return cartesian;
  };
  // 传入起点、终点 画线
  const drawLine = (start, end, color, ground) => {
    let line = window.viewer.entities.add({
      polyline: {
        positions: new Cesium.CallbackProperty(() => {
          return [start, end];
        }),
        material: color,
        width: 3,
        clampToGround: ground,
      },
    });
    return line;
  };
  const drawDynamicLine = (dynamicPositions, color, ground) => {
    let lineEntity = window.viewer.entities.add({
      polyline: {
        positions: dynamicPositions,
        material: color,
        width: 3,
        clampToGround: ground,
      },
    });
    return lineEntity;
  };
  const drawDynamicPolygon = positionData => {
    let polygon = window.viewer.entities.add({
      polygon: {
        hierarchy: positionData,
        outline: true,
        outlineColor: Cesium.Color.YELLOW.withAlpha(0.7),
        outlineWidth: 5,
        material: new Cesium.ColorMaterialProperty(
          Cesium.Color.YELLOW.withAlpha(0.7)
        ),
      },
    });
    return polygon;
  };
  const drawPolygon = positionData => {
    let polygon = window.viewer.entities.add({
      polygon: {
        hierarchy: positionData,
        outline: true,
        outlineColor: Cesium.Color.YELLOW.withAlpha(0.7),
        outlineWidth: 5,
        material: new Cesium.ColorMaterialProperty(
          Cesium.Color.YELLOW.withAlpha(0.7)
        ),
      },
    });
    return polygon;
  };
  // 传入坐标和标签名 画点
  const drawPoint = (position, labelName) => {
    let point = window.viewer.entities.add({
      position: position,
      point: {
        color: Cesium.Color.fromCssColorString("#3388ff"),
        pixelSize: 6,
        outlineColor: Cesium.Color.fromCssColorString("#ffffff"),
        outlineWidth: 2,
        scaleByDistance: new Cesium.NearFarScalar(1.5e2, 1.0, 8.0e6, 0.2),
      },
      label: {
        text: labelName || "",
        font: "17px 楷体",
        color: Cesium.Color.AZURE,
        outline: true,
        outlineColor: Cesium.Color.BLACK,
        outlineWidth: 2,
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        pixelOffset: new Cesium.Cartesian2(0, -20), //偏移量
        distanceDisplayCondition: new Cesium.DistanceDisplayCondition(
          0.0,
          2000000
        ),
      },
    });
    return point;
  };
  const visual = ref({
    pointList: [],
    floatingPoint: undefined,
    lineEntity: undefined,
    observer: null,
    target: null,
    excludeList: []
  });
  const height = ref({
    show: false,
    pointList: [],
    floatingPoint: undefined,
    polygonEntity: undefined,
    polygonPrimitive: undefined,
    drawId: "redPolygon",
    drawHeight: 0,
    modelHeight: 5,
    maxHeight: 200,
    baseHeight: 0,
    //点实体
    pointEntiyts: [],
  });
  const terminateShape = mode => {
    if (mode === "visual") {
      visual.value.pointList.pop();
      window.viewer.entities.remove(visual.value.floatingPoint);
      window.viewer.entities.remove(visual.value.lineEntity);
      visual.value.floatingPoint = undefined;
      visual.value.lineEntity = undefined;
      visual.value.pointList = [];
      visual.value.observer = null;
      visual.value.target = null;
    }
    if (mode === "height") {
      height.value.pointList.pop();
      window.viewer.entities.remove(height.value.floatingPoint);
      window.viewer.entities.remove(height.value.polygonEntity);
      height.value.polygonPrimitive = drawLimitHeight();
      height.value.floatingPoint = undefined;
      height.value.polygonEntity = undefined;
    }
  };
  //笛卡尔坐标系转经纬度
  const cartesian2WGS84 = position => {
    let ellipsoid = window.viewer.scene.globe.ellipsoid;
    let cartographic = ellipsoid.cartesianToCartographic(position);
    return cartographic;
  };
  //经纬度转笛卡尔坐标系
  const WGS2cartesian = position => {
    return Cesium.Cartesian3.fromDegrees(
      position.longitude,
      position.latitude,
      position.height
    );
  };
  //弧度转经纬度和高度
  const radian2lnglat = radian => {
    return {
      longitude: Number(Cesium.Math.toDegrees(radian.longitude).toFixed(6)),
      latitude: Number(Cesium.Math.toDegrees(radian.latitude).toFixed(6)),
      height: Number(radian.height.toFixed(2)),
    };
  };
  //根据经纬度计算两点之间的距离
  const distance = (point1, point2) => {
    let geodesic = new Cesium.EllipsoidGeodesic();
    geodesic.setEndPoints(point1, point2);
    let distance = geodesic.surfaceDistance;
    //返回两点之间的距离
    distance = Math.sqrt(
      Math.pow(distance, 2) + Math.pow(point2.height - point1.height, 2)
    );
    return distance.toFixed(2);
  };
  //获得最小高程值
  const getMinValue = arr => {
    let minz = arr[0];
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] < minz) {
        minz = arr[i];
      }
    }
    return minz.toFixed(0);
  };
  //获得最大高程值
  const getMaxValue = arr => {
    let maxz = arr[0];
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] > maxz) {
        maxz = arr[i];
      }
    }
    return maxz.toFixed(0);
  };
  /**
   * =====通用方法 END=====
   */

  /**
   * =====剖面分析 START=====
   */
  const profile = ref({
    start: null,
    end: null
  });
  const profileAnalyse = () => {
    let positions = [cartesian2WGS84(profile.value.start)];
    // 插值19个点，点越多模拟越精确，但是效率会低
    let count = 29;
    for (let i = 1; i < count; i++) {
      let cart = Cesium.Cartesian3.lerp(
        profile.value.start,
        profile.value.end,
        i / count,
        new Cesium.Cartesian3()
      );
      positions.push(cartesian2WGS84(cart));
    }
    positions.push(cartesian2WGS84(profile.value.end));
    // 异步使用最精确的地形采样获取地形高度
    Cesium.sampleTerrainMostDetailed(
      Cesium.createWorldTerrain(),
      positions //此处坐标类型为弧度
    ).then(updatedPositions => {
      // 处理返回的数据
      let data = {
        height: [],
        latlng: [],
        distance: [],
      };
      for (let i = 0; i < updatedPositions.length; i++) {
        data.height.push(Number(updatedPositions[i].height.toFixed(2)));
        data.latlng.push(radian2lnglat(updatedPositions[i]));
        data.distance.push(
          Number(distance(updatedPositions[i], updatedPositions[0]))
        );
      }
      // 绘制高程走势图
      document.getElementById("profileAnalysis-result").style.display = "block";
      nextTick().then(() => {
        // 使用Echart等图表工具可视化
        if (profileChart == null) {
          profileChart = echarts.init(
            document.getElementById("profileAnalysis-result")
          );
          initChart(data, false);
        } else {
          initChart(data, true);
        }
      });
    });
  };
  const initChart = (data, isMerge) => {
    let option = {
      tooltip: {
        trigger: "axis",
        formatter: params => {
          if (params.length === 0) {
            return inhtml;
          }
          let index = params[0].dataIndex;
          let distance = data.distance[index];
          let position = data.latlng[index];
          let height = data.height[index];
          let inhtml = `当前位置<br/>
                            距起点：${distance}米<br/>
                            海拔：${height}米<br/>
                            经度：${position.longitude.toFixed(4)}<br/>
                            纬度：${position.latitude.toFixed(4)}`;
          moveMarker(data.latlng[index]);
          return inhtml;
        },
      },
      title: {
        left: "center",
        text: "海拔走势图",
        textStyle: {
          color: "rgb(255, 70, 131)",
        },
      },
      grid: {
        left: 10,
        right: 10,
        bottom: 10,
        containLabel: true,
      },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: data.distance,
        axisLabel: {
          formatter: "{value} 米",
          color: "#ffffff",
        },
      },
      yAxis: {
        type: "value",
        min: getMinValue(data.height),
        max: getMaxValue(data.height),
        axisLabel: {
          formatter: "{value} 米",
          color: "#ffffff",
        },
      },
      series: [
        {
          name: "高程值",
          type: "line",
          smooth: true,
          symbol: "none",
          sampling: "lttb",
          itemStyle: {
            color: "rgb(255, 70, 131)",
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: "rgb(255, 158, 68)",
              },
              {
                offset: 1,
                color: "rgb(255, 70, 131)",
              },
            ]),
          },
          data: data.height,
        },
      ],
    };
    profileChart.setOption(option, isMerge);
    //添加markerEntity
    window.viewer.entities.add(markerEntity);
  };
  // 地图上的标注随鼠标hover图表而运动
  const moveMarker = position => {
    let entity = window.viewer.entities.getById("marker");
    if (entity) {
      entity.position = WGS2cartesian(position);
    }
  };
  /**
   * =====剖面分析 END=====
   */

  /**
   * =====限高分析 START=====
   */
  const drawLimitHeight = () => {
    return window.viewer.scene.primitives.add(
      new Cesium.ClassificationPrimitive({
        geometryInstances: new Cesium.GeometryInstance({
          geometry: new Cesium.PolygonGeometry({
            polygonHierarchy: new Cesium.PolygonHierarchy(
              height.value.pointList
            ),
            height: height.value.modelHeight + height.value.drawHeight + height.value.baseHeight,
            extrudedHeight: height.value.maxHeight + height.value.baseHeight,
          }),
          attributes: {
            //顶点着色器属性
            color: Cesium.ColorGeometryInstanceAttribute.fromColor(
              Cesium.Color.RED.withAlpha(0.5)
            ),
          },
          id: height.value.drawId,
        }),
        classificationType: Cesium.ClassificationType.CESIUM_3D_TILE,
      })
    );
  };
  /**
   * =====限高分析 END=====
   */

  /**
   * =====通视分析 START=====
   */
  const analysisVisible = () => {
    let start = visual.value.pointList[0];
    let end = visual.value.pointList[1];
    // 计算射线方向
    let direction = Cesium.Cartesian3.normalize(
      Cesium.Cartesian3.subtract(end, start, new Cesium.Cartesian3()),
      new Cesium.Cartesian3()
    );
    // 建立射线
    let ray = new Cesium.Ray(start, direction);
    let exList = visual.value.excludeList;
    exList.push(visual.value.observer);
    let result = window.viewer.scene.pickFromRay(ray, exList);
    showIntersection(result, end, start);
  };
  const showIntersection = (result, end, start) => {
    if (
      Cesium.defined(result)
      && Cesium.defined(result.object)
      && Cesium.defined(result.position)
    ) {
      drawLine(start, result.position, Cesium.Color.GREEN.withAlpha(0.5), false); // 可视区域
      drawLine(end, result.position, Cesium.Color.RED.withAlpha(0.5), false); // 不可视区域
    } else {
      drawLine(start, end, Cesium.Color.GREEN, false);
    }
  };
  /**
   * =====通视分析 END=====
   */

  /**
   * =====量算组件 START=====
   */
  const heightMeasureHandler = pixel => {
    if (!Cesium.defined(window.graphicManager)) {
      return;
    }
    const position = window.viewer.scene.pickPosition(pixel);
    window.graphicManager.pushNode(position);
  };
  return {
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
  };
}

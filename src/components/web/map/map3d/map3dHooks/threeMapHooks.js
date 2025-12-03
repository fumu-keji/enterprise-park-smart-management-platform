/* eslint-disable indent */
import { getQueryVariable, generateShortStr } from "@/utils/functionUtil";
//vue相关
import { app } from "@/main";
export function threeMapHooks() {
  const AppInstance = app.config.globalProperties;
  /**
  * 事件编排动作
  */
  // 设置相机参数
  const set3DMapCameraInfo = (x, y, z, roll, pitch, heading) => {
    window.viewer.camera.setView({
      destination: Cesium.Cartesian3.fromDegrees(
        new Number(x),
        new Number(y),
        new Number(z)
      ),
      orientation: {
        roll: new Number(roll) * (Math.PI / 180),
        pitch: new Number(pitch) * (Math.PI / 180),
        heading: new Number(heading) * (Math.PI / 180)
      }
    });
  };
  // 加载wms图层
  const addWmsLayer = (layerName, layerUrl) => {
    const getBboxArray = getQueryVariable(layerUrl, "bbox");
    let addlayer = new Cesium.WebMapServiceImageryProvider({
      url: layerUrl.split("?")[0],
      layers: getQueryVariable(layerUrl, "layers"),
      // 设置图层范围,没有bbox,默认就是全球范围
      rectangle: getBboxArray ? Cesium.Rectangle.fromDegrees(Number(getBboxArray.split(",")[0]), Number(getBboxArray.split(",")[1]), Number(getBboxArray.split(",")[2]), Number(getBboxArray.split(",")[3])) : Cesium.Rectangle.MAX_VALUE,
      parameters: {
        srs: "EPSG:4490",
        style: "",
        transparent: true,
        format: "image/png",
      }
    });
    addlayer.name = layerName;
    addlayer.tag = "addlayer";
    window.viewer.imageryLayers.addImageryProvider(addlayer);
  };
  // 加载wmts图层
  const addWmtsLayer = (layerName, layerUrl) => {
    let srs = getQueryVariable(layerUrl, "TILEMATRIXSET");
    const getBboxArray = getQueryVariable(layerUrl, "bbox");
    let addlayer = new Cesium.WebMapTileServiceImageryProvider({
      url: layerUrl.split("?")[0],
      layer: getQueryVariable(layerUrl, "LAYER"),
      // 设置图层范围,没有bbox,默认就是全球范围
      rectangle: getBboxArray ? Cesium.Rectangle.fromDegrees(Number(getBboxArray.split(",")[0]), Number(getBboxArray.split(",")[1]), Number(getBboxArray.split(",")[2]), Number(getBboxArray.split(",")[3])) : Cesium.Rectangle.MAX_VALUE,
      format: "image/png",
      tileMatrixSetID: srs,
      style: "",
      tileMatrixLabels: [
        `${srs}:0`, `${srs}:1`, `${srs}:2`, `${srs}:3`, `${srs}:4`, `${srs}:5`, `${srs}:6`,
        `${srs}:7`, `${srs}:8`, `${srs}:9`, `${srs}:10`, `${srs}:11`, `${srs}:12`, `${srs}:13`,
        `${srs}:14`, `${srs}:15`, `${srs}:16`, `${srs}:18`, `${srs}:19`, `${srs}:20`
      ],
      tilingScheme: new Cesium.GeographicTilingScheme()
    });
    addlayer.name = layerName;
    addlayer.tag = "addlayer";
    window.viewer.imageryLayers.addImageryProvider(addlayer);
  };
  // 暂不支持加载矢量切片图层
  const addVertorLayer = (layerName, layerUrl) => { };
  const filterFnc = {
    "WMS": addWmsLayer,
    "WMTS": addWmtsLayer,
    "VERTOR": addVertorLayer,
  };
  // 添加一个图层
  const add3DMapLayer = (layerType, serviceType, layerName, layerUrl) => {
    try {
      if (layerType === "service") {
        filterFnc[serviceType](layerName, layerUrl);
      }
      if (layerType === "geojson") {
        let data = JSON.parse(layerUrl);
        if (typeof data === "object") {
          if (data.crs) {
            delete data.crs;
          }
        }
        let source = Cesium.GeoJsonDataSource.load(data, {
          stroke: Cesium.Color.RED.withAlpha(0.7),
          strokeWidth: 2,
          fill: Cesium.Color.RED.withAlpha(0.2),
          clampToGround: true //设置贴地
        });
        source.then(e => {
          e.name = layerName;
          e.tag = "addlayer";
        });
        window.viewer.dataSources.add(source);
      }
    } catch (err) {
      AppInstance.$message.error(`${err}配置错误，请联系管理员处理`);
    }
  };
  // 根据图层名称和类型获取图层信息
  const getLayerByTypeAndLayerName = (layerType, layerName) => {
    let retsult = null;
    if (layerType === "service") {
      window.viewer.imageryLayers._layers.forEach(layer => {
        if (layer.imageryProvider.tag === "addlayer" && layer.imageryProvider.name === layerName) {
          retsult = layer;
        }
      });
    } else if (layerType === "geojson") {
      retsult = window.viewer.dataSources.getByName(layerName) ? window.viewer.dataSources.getByName(layerName)[0] : null;
    } else if (layerType === "3dMarkPoint") {
      retsult = [];
      window.viewer.entities.values.forEach(item => {
        if (item.tag === "3dMarkPoint" && item.name === layerName) {
          retsult.push(item);
        }
      });
    }
    return retsult;
  };
  // 删除一个图层
  const delete3DMapLayer = (layerType, layerName) => {
    let layer = getLayerByTypeAndLayerName(layerType, layerName);
    if (!layer) { return; }
    if (layerType === "service") {
      window.viewer.imageryLayers.remove(layer);
    } else if (layerType === "geojson") {
      window.viewer.dataSources.remove(layer);
    }
  };
  // 清除添加的所有图层
  const clear3DMapLayer = () => {
    window.viewer.imageryLayers._layers.forEach(layer => {
      if (layer.imageryProvider.tag === "addlayer") {
        window.viewer.imageryLayers.remove(layer);
      }
    });
    window.viewer.dataSources.removeAll();
  };
  // 添加一个模型
  const add3DModel = (url, modelName, height) => {
    let tilesetModel = new Cesium.Cesium3DTileset({
      url,
    });
    let tileset = window.viewer.scene.primitives.add(tilesetModel);
    tileset.tileName = modelName;
    tileset.tag = "addmodel";
    tilesetModel.readyPromise.then(tileset => {
      // 设置3dtiles高度
      let cartographic = Cesium.Cartographic.fromCartesian(
        tileset.boundingSphere.center
      );
      let surface = Cesium.Cartesian3.fromRadians(
        cartographic.longitude,
        cartographic.latitude,
        0.0
      );
      let offset = Cesium.Cartesian3.fromRadians(
        cartographic.longitude,
        cartographic.latitude,
        height
      );
      let translation = Cesium.Cartesian3.subtract(
        offset,
        surface,
        new Cesium.Cartesian3()
      );
      tileset.modelMatrix = Cesium.Matrix4.fromTranslation(translation);
    });
  };
  // 删除一个模型
  const delete3DModel = name => {
    window.viewer.scene.primitives._primitives.forEach(item => {
      if (item.tileName === name && item.tag === "addmodel") {
        window.viewer.scene.primitives.remove(item);
      }
    });
  };
  // 聚焦图层
  const focus3DMapLayer = (layerType, layerName) => {
    let layer = getLayerByTypeAndLayerName(layerType, layerName);
    if (layer) {
      window.viewer.zoomTo(layer);
      return;
    }
    AppInstance.$message.error("获取不到图层的边界，请手动设置中心点和缩放层级");
  };
  // 聚焦模型
  const focus3DModel = modelName => {
    window.viewer.scene.primitives._primitives.forEach(item => {
      if (item.tileName === modelName && item.tag === "addmodel") {
        window.viewer.zoomTo(item);
      }
    });
  };
  // 添加标注
  const add3DMapMarkPoint = (layerName, pointData, textStyle) => {
    const { textColor, textFontSize, textFill } = textStyle;
    let fillColor = textColor ? textColor === "transprent" ? Cesium.Color.WHITE : Cesium.Color.fromCssColorString(textColor) : Cesium.Color.WHITE;
    let backgroundColor = textFill ? textFill === "transprent" ? Cesium.Color.TRANSPARENT : Cesium.Color.fromCssColorString(textFill) : Cesium.Color.TRANSPARENT;
    pointData.forEach(point => {
      let coor = point.coordinate.split(",");
      window.viewer.entities.add({
        tag: "3dMarkPoint",
        name: layerName,
        position: Cesium.Cartesian3.fromDegrees(Number(coor[0]), Number(coor[1]), point.height || 5),
        billboard: {
          image: point.imageUrl || "",
          scale: point.imageScale || 0.8,
          disableDepthTestDistance: Number.POSITIVE_INFINITY, //去掉地形\模型遮挡
          heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
          clampToGround: true,
        },
        label: {
          text: point.textName,
          font: (textFontSize || 16) + "px 楷体",
          style: Cesium.LabelStyle.FILL_AND_OUTLINE,
          fillColor: fillColor,
          backgroundColor: backgroundColor,
          outline: true,
          outlineColor: Cesium.Color.BLACK,
          outlineWidth: 2,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          pixelOffset: new Cesium.Cartesian2(Number(point.textOffsetX) || 0, Number(point.textOffsetY) || -40), //偏移量
          disableDepthTestDistance: Number.POSITIVE_INFINITY, //去掉地形\模型遮挡
          heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
          clampToGround: true,
        }
      });
    });

  };
  // 删除标注
  const delete3DMapMarkPoint = layerName => {
    // cesium中的entities是实时获取的,删掉一个后,它重新去viewer中获取,顺序发送变化,
    //循环遍历始终只删除第一个即可解决
    let entities = window.viewer.entities.values;
    let length = entities.length;
    for (let index = 0; index < length; index++) {
      let item = entities[0];
      if (item.tag === "3dMarkPoint" && item.name === layerName) {
        window.viewer.entities.remove(item);
      }
    }
  };
  // 添加单体化图层
  const add3DMonolithicLayer = (layerName, jsonData) => {
    let data = JSON.parse(jsonData);
    data.forEach(item => {
      let coordinates = item.coordinates;
      let layer = window.viewer.scene.primitives.add(
        new Cesium.ClassificationPrimitive({
          geometryInstances: new Cesium.GeometryInstance({
            geometry: new Cesium.PolygonGeometry({
              polygonHierarchy: new Cesium.PolygonHierarchy(
                Cesium.Cartesian3.fromDegreesArrayHeights(coordinates)
              ),
              extrudedHeight: 7000,
            }),
            attributes: {
              //顶点着色器属性
              color: Cesium.ColorGeometryInstanceAttribute.fromColor(
                new Cesium.Color(1, 1, 1, 128)
              ),
              show: new Cesium.ShowGeometryInstanceAttribute(true), //确定是否显示几何实例
            },
            id: generateShortStr(), //随机生成id,实际使用时可以设置成数据中的id
          }),
          classificationType: Cesium.ClassificationType.CESIUM_3D_TILE, //是否影响地形
        })
      );
      layer.name = layerName;
      layer.tag = "3DMonolithicLayer";
    });
  };
  return {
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
  };
}


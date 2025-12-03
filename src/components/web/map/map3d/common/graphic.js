import * as turf from "@turf/turf";
const radiansPerDegree = Math.PI / 180.0; //角度转化为弧度(rad)
const degreesPerRadian = 180.0 / Math.PI; //弧度转化为角度
const color = Cesium.Color.fromCssColorString("rgba(247,224,32,0.6)");
const pointStyle = {
  pixelSize: 8,
  color: color
};
const labelStyle = {
  font: "17px 楷体",
  color: Cesium.Color.BLANCHEDALMOND,
  outline: true,
  outlineColor: Cesium.Color.BLACK,
  outlineWidth: 2,
  horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
  verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
  pixelOffset: new Cesium.Cartesian2(0, -10), //偏移量
  distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0.0, 2000000),
  disableDepthTestDistance: Number.POSITIVE_INFINITY, //去掉地形\模型遮挡
  heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
  clampToGround: true,
};
const PolylineGraphic = (function () {
  function _(viewer, options = {}, isAddLabel = true) {
    this.viewer = viewer;
    this.isAddLabel = isAddLabel;
    viewer.scene.postProcessStages.fxaa.enabled = false;
    this.options = {
      polyline: options
    };
    this.positions = options.positions || [];
    this.entity = this._init();
    this.distance = this.getDistance;
    this.idDestroyed = false;
    this.labels = [];
  }
  _.prototype._init = function () {
    const self = this;
    const _update = function () {
      return self.positions;
    };
    //实时更新polyline.positions
    this.options.polyline.positions = new Cesium.CallbackProperty(_update, false);
    const entity = this.viewer.entities.add(this.options);
    return entity;
  };
  _.prototype.remove = function () {
    this.viewer.entities.remove(this.entity);
    for (let p of this.labels) {
      this.viewer.entities.remove(p);
    }
  };
  _.prototype.destroy = function () {
    this.options = {};
    this.positions = [];
    this.entity = undefined;
    this.viewer = undefined;
    this.idDestroyed = true;
  };
  _.prototype.stopEdit = function () {
    if (this.isAddLabel) {
      const label = this.createLabel();
      const position = this.positions[this.positions.length - 1];
      // this.options.position=this.positions[this.positions.length-1]
      const lastlabel = this.labels.pop();
      this.viewer.entities.remove(lastlabel);
      // this.remove()
      this.labels.push(this.viewer.entities.add({
        position: position,
        label: label
      }));
    }
  };
  _.prototype.pushNode = function (cartesian) {
    this.positions.push(cartesian);
    const lo = labelStyle;
    let dis = this.getDistance();
    dis = dis > 1000 ? (dis / 1000).toFixed(2) + "km" : dis.toFixed(2) + "m";
    lo.text = this.positions.length > 1 ? dis : "起点";
    const label = this.viewer.entities.add({
      position: cartesian,
      point: pointStyle,
      label: this.isAddLabel ? lo : ""
    });
    this.labels.push(label);
  };
  _.prototype.popNode = function () {
    this.positions.pop();
    const label = this.labels.pop();
    this.viewer.entities.remove(label);
  };
  _.prototype.createLabel = function () {
    const length = this.getDistance() > 10 * 1000
      ? "总长度" + (this.getDistance() / 1000).toFixed(2) + "km"
      : "总长度" + this.getDistance().toFixed(2) + "m";
    const label = labelStyle;
    label.text = length;
    return label;
  };
  _.prototype.getDistance = function () {
    let distance = 0;
    const positions = this.positions;
    for (let i = 0; i < positions.length - 1; i++) {

      let point1cartographic = Cesium.Cartographic.fromCartesian(positions[i]);
      let point2cartographic = Cesium.Cartographic.fromCartesian(positions[i + 1]);
      /**根据经纬度计算出距离**/
      let geodesic = new Cesium.EllipsoidGeodesic();
      geodesic.setEndPoints(point1cartographic, point2cartographic);
      let s = geodesic.surfaceDistance;
      //返回两点之间的距离
      s = Math.sqrt(Math.pow(s, 2) + Math.pow(point2cartographic.height - point1cartographic.height, 2));
      distance = distance + s;
    }
    return distance;
  };
  return _;
})();
const HeightGraphic = (function () {
  function _(viewer, options) {
    this.viewer = viewer;
    viewer.scene.postProcessStages.fxaa.enabled = false;
    this.options = {
      polyline: options
    };
    this.positions = options.positions || [];
    this.entity = this._init();
    this.idDestroyed = false;
    this._depthTestAgainstTerrain = this.viewer.scene.globe.depthTestAgainstTerrain;
    this.nodes = [];
  }
  _.prototype._init = function () {
    this.viewer.scene.globe.depthTestAgainstTerrain = true;
    const self = this;
    const _update = function () {
      return self.positions;
    };
    //实时更新polyline.positions
    this.options.polyline.positions = new Cesium.CallbackProperty(_update, false);
    const entity = this.viewer.entities.add(this.options);
    return entity;
  };
  _.prototype.remove = function () {
    this.viewer.entities.remove(this.entity);
    if (this.tmpPolyline) {
      this.viewer.entities.remove(this.tmpPolyline);
    }
    for (let p of this.nodes) {
      this.viewer.entities.remove(p);
    }
  };
  _.prototype.pushNode = function (cartesian) {
    this.positions.push(cartesian);
    const p = this.viewer.entities.add({
      position: cartesian,
      point: pointStyle
    });
    this.nodes.push(p);
  };
  _.prototype.popNode = function () {
    this.positions.pop();
    const p = this.nodes.pop();
    this.viewer.entities.remove(p);
  };
  _.prototype.destroy = function () {
    this.options = {};
    this.positions = [];
    this.entity = undefined;
    this.viewer = undefined;
    this.idDestroyed = true;
    this.tmpPolyline = undefined;
  };
  _.prototype.stopEdit = function () {
    this.viewer.scene.globe.depthTestAgainstTerrain = this._depthTestAgainstTerrain;
    this.options.label = this.createLabel();
    this.options.polyline.positions = this.positions;
    this.options.position = this.positions[this.positions.length - 1];
    this.remove();
    this.tmpPolyline = this.createAssitGraphic();
    this.entity = this.viewer.entities.add(this.options);
  };
  /**
   * 创建辅助线
   */
  _.prototype.createAssitGraphic = function () {
    if (this.positions.length !== 2) {
      return;
    }
    const startC = Cesium.Cartographic.fromCartesian(this.positions[0]);
    const endC = Cesium.Cartographic.fromCartesian(this.positions[1]);
    const tmp = Cesium.Cartesian3.fromRadians(
      endC.longitude,
      endC.latitude,
      startC.height
    );
    const pts = [this.positions[0], tmp, this.positions[1]];
    return this.viewer.entities.add({
      polyline: {
        positions: pts,
        material: new Cesium.PolylineDashMaterialProperty({
          color: color
        }),
        width: 3
      }
    });

  };
  _.prototype.createLabel = function () {
    const label = labelStyle;
    let height = this.getHeight();
    height = height < 0 ? height * -1 : height;
    label.text = "高" + height + "m";
    return label;
  };
  _.prototype.getHeight = function () {
    if (this.positions.length !== 2) {
      return "Nan";
    }
    const startC = Cesium.Cartographic.fromCartesian(this.positions[0]);
    const endC = Cesium.Cartographic.fromCartesian(this.positions[1]);
    if (startC && endC) {
      return (endC.height - startC.height).toFixed(2);
    } else {
      return "NaN";
    }
  };
  return _;
})();
const PolygonGraphic = (function () {
  function _(viewer, options = {}, isAddLabel = true) {
    this.viewer = viewer;
    this.isAddLabel = isAddLabel;
    viewer.scene.postProcessStages.fxaa.enabled = false;
    this.options = {
      polygon: options
    };
    this.positions = options.hierarchy || [];
    this.entity = this._init();
    this.area = this.getArea();
    this.idDestroyed = false;
    this.nodes = [];
  }
  _.prototype._init = function () {
    const self = this;
    const _update = function () {
      return new Cesium.PolygonHierarchy(self.positions);
    };
    //实时更新polyline.positions
    this.options.polygon.hierarchy = new Cesium.CallbackProperty(_update, false);
    const entity = this.viewer.entities.add(this.options);
    return entity;
  };
  _.prototype.remove = function () {
    this.viewer.entities.remove(this.entity);
    for (let p of this.nodes) {
      this.viewer.entities.remove(p);
    }
  };
  _.prototype.pushNode = function (cartesian) {
    this.positions.push(cartesian);
    const p = this.viewer.entities.add({
      position: cartesian,
      point: pointStyle
    });
    this.nodes.push(p);
  };
  _.prototype.popNode = function () {
    this.positions.pop();
    const p = this.nodes.pop();
    this.viewer.entities.remove(p);
  };
  _.prototype.destroy = function () {
    this.options = {};
    this.positions = [];
    this.entity = undefined;
    this.viewer = undefined;
    this.idDestroyed = true;
  };
  _.prototype.stopEdit = function () {
    // this.options.label = this.createLabel()
    // const position = this.positions[this.positions.length - 1];
    if (this.isAddLabel) {
      const position = this.getCenter();
      const label = this.createLabel();
      this.nodes.push(this.viewer.entities.add({
        position: position,
        label: label
      }));
    }
  };
  _.prototype.getCenter = function () {
    let z = 0.0;
    let coor = [[]];
    for (let index = 0; index < this.positions.length; index++) {
      coor[0].push([this.positions[index].x, this.positions[index].y]);
      if (z < this.positions[index].z) { //高度取最大
        z = this.positions[index].z;
      }
    }
    coor[0].push(coor[0][0]);
    let center = turf.centroid(turf.polygon(coor));
    return new Cesium.Cartesian3(center.geometry.coordinates[0], center.geometry.coordinates[1], z + 10);
  };
  _.prototype.createLabel = function () {
    const area = this.getArea() < 0.1
      ? (this.getArea() * 1000 * 1000).toFixed(2) + "m²"
      : this.getArea().toFixed(2) + "km²";
    const label = labelStyle;
    label.text = "面积:" + area;
    return label;
  };
  _.prototype.getDistance = function () {
    let distance = 0;
    const positions = this.positions;
    for (let i = 0; i < positions.length - 1; i++) {

      let point1cartographic = Cesium.Cartographic.fromCartesian(positions[i]);
      let point2cartographic = Cesium.Cartographic.fromCartesian(positions[i + 1]);
      /**根据经纬度计算出距离**/
      let geodesic = new Cesium.EllipsoidGeodesic();
      geodesic.setEndPoints(point1cartographic, point2cartographic);
      let s = geodesic.surfaceDistance;
      //返回两点之间的距离
      s = Math.sqrt(Math.pow(s, 2) + Math.pow(point2cartographic.height - point1cartographic.height, 2));
      distance = distance + s;
    }
    return distance.toFixed(2);
  };
  //计算多边形面积
  function getArea() {
    const positions = this.positions;
    const points = this.positions.map(_ => {
      const cartographic = Cesium.Cartographic.fromCartesian(_);
      return {
        lon: Cesium.Math.toDegrees(cartographic.longitude),
        lat: Cesium.Math.toDegrees(cartographic.latitude),
        height: cartographic.height
      };
    });

    let res = 0;
    //拆分三角曲面

    for (let i = 0; i < points.length - 2; i++) {
      let j = (i + 1) % points.length;
      let k = (i + 2) % points.length;
      let totalAngle = Angle(points[i], points[j], points[k]);


      let disTemp1 = distance(positions[i], positions[j]);
      let disTemp2 = distance(positions[j], positions[k]);
      // let dis_temp1 = distance(points[i], points[j]);
      // let dis_temp2 = distance(points[j], points[k]);
      res += disTemp1 * disTemp2 * Math.abs(Math.sin(totalAngle));
    }


    return res / 1000 / 1000;
  }

  function distance(point1, point2) {
    let point1cartographic = Cesium.Cartographic.fromCartesian(point1);
    let point2cartographic = Cesium.Cartographic.fromCartesian(point2);
    /**根据经纬度计算出距离**/
    let geodesic = new Cesium.EllipsoidGeodesic();
    geodesic.setEndPoints(point1cartographic, point2cartographic);
    let s = geodesic.surfaceDistance;
    //返回两点之间的距离
    s = Math.sqrt(Math.pow(s, 2) + Math.pow(point2cartographic.height - point1cartographic.height, 2));
    return s;
  }

  /*角度*/
  function Angle(p1, p2, p3) {
    let bearing21 = Bearing(p2, p1);
    let bearing23 = Bearing(p2, p3);
    let angle = bearing21 - bearing23;
    if (angle < 0) {
      angle += 360;
    }
    return angle;
  }
  /*方向*/
  function Bearing(from, to) {
    let lat1 = from.lat * radiansPerDegree;
    let lon1 = from.lon * radiansPerDegree;
    let lat2 = to.lat * radiansPerDegree;
    let lon2 = to.lon * radiansPerDegree;
    let angle = -Math.atan2(Math.sin(lon1 - lon2) * Math.cos(lat2), (Math.cos(lat1) * Math.sin(lat2)) - (Math.sin(lat1) * Math.cos(lat2) * Math.cos(lon1 - lon2)));
    if (angle < 0) {
      angle += Math.PI * 2.0;
    }
    angle = angle * degreesPerRadian; //角度
    return angle;
  }
  _.prototype.getArea = getArea;
  return _;
})();
export {
  PolylineGraphic,
  PolygonGraphic,
  HeightGraphic
};

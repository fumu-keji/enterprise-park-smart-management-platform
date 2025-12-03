import excavateSide from "@/assets/image/excavate_side_min.jpg";
import excavateBottom from "@/assets/image/excavate_bottom_min.jpg";

class excavateTerrain {
  constructor (viewer, config, tiles) {
    this.viewer = viewer;
    this.config = config;
    this.tiles = tiles;
    this.analysis();
  }
  analysis() {
    var viewer = this.viewer;
    var config = this.config;
    var ellipsoid = viewer.scene.globe.ellipsoid;
    var arr = config.positions;
    var nArr = [];
    var nArr2 = [];
    arr.forEach(element => {
      var catographic = Cesium.Cartographic.fromCartesian(element);
      var height = catographic.height;
      var cartographic = ellipsoid.cartesianToCartographic(element);
      var lat = Cesium.Math.toDegrees(cartographic.latitude);
      var lng = Cesium.Math.toDegrees(cartographic.longitude);
      nArr.push({
        x: lng,
        y: lat,
        z: height,
      });
      nArr2.push({
        x: lng,
        y: lat,
        z: height,
      });
    });

    var cartographic = ellipsoid.cartesianToCartographic({
      x: arr[0].x,
      y: arr[0].y,
      z: arr[0].z,
    });
    var catographic1 = Cesium.Cartographic.fromCartesian(arr[0]);
    var height1 = catographic1.height;
    var lat = Cesium.Math.toDegrees(cartographic.latitude);
    var lng = Cesium.Math.toDegrees(cartographic.longitude);
    nArr2.push({
      x: lng,
      y: lat,
      z: height1,
    });
    this.excavate(nArr, nArr2);
  }

  excavate(arr, nArr2) {
    var viewer = this.viewer;
    var config = this.config;
    var self = this;
    var ellipsoid = viewer.scene.globe.ellipsoid;
    var nar = [];
    var hhh = [];
    var flag = self.isClockWise(arr);
    if (flag === true) {
      arr.reverse();
      nArr2.reverse();
    }
    arr.forEach(element => {
      nar.push(element.x);
      nar.push(element.y);
      nar.push(element.z);       //人为添加高度
      hhh.push(element.z);
    });
    var points = [];
    arr.forEach(element => {
      points.push(Cesium.Cartesian3.fromDegrees(element.x, element.y, element.z));
    });
    // 模型裁剪面生成
    this.tiles.map(tileSet => {
      this.creatModeClippingPlanes(this.config.positions, tileSet);
    });
    try {
      viewer.entities.removeById("entityDM");
      viewer.entities.removeById("entityDMBJ");
    } catch (error) {
      console.log(error);
    }

    var min;
    for (let i = 0; i < hhh.length; i++) {
      for (var j = i; j < hhh.length; j++) {
        if (hhh[i] > hhh[j]) {
          min = hhh[j];
          hhh[j] = hhh[i];
          hhh[i] = min;
        }
      }
    }
    viewer.entities.add({
      id: "entityDM",
      polygon: {
        // hierarchy: Cesium.Cartesian3.fromDegreesArray(nar),            //因为高度置换api
        hierarchy: Cesium.Cartesian3.fromDegreesArrayHeights(nar),
        material: new Cesium.ImageMaterialProperty({
          image: excavateBottom,
          color: new Cesium.Color.fromCssColorString("#cbc6c2"),
          repeat: new Cesium.Cartesian2(1, 1),
        }),
        height: hhh[0] - config.height,
      },
    });

    var maximumHeightsARR = [];
    var minimumHeights = [];
    var terrainSamplePositions = [];
    var length = 1024;
    var nar22 = [];

    let startLon, endLon, starty, endy, x, y, lon, lat, position;
    nArr2.forEach((element, index) => {
      if (index < nArr2.length - 1) {
        startLon = Cesium.Math.toRadians(element.x);
        endLon = Cesium.Math.toRadians(nArr2[index + 1].x);
        starty = Cesium.Math.toRadians(element.y);
        endy = Cesium.Math.toRadians(nArr2[index + 1].y);

        for (let i = 0; i < length; ++i) {
          x = Cesium.Math.lerp(element.x, nArr2[index + 1].x, i / (length - 1));
          y = Cesium.Math.lerp(element.y, nArr2[index + 1].y, i / (length - 1));

          lon = Cesium.Math.lerp(startLon, endLon, i / (length - 1));
          lat = Cesium.Math.lerp(starty, endy, i / (length - 1));
          position = new Cesium.Cartographic(lon, lat);
          terrainSamplePositions.push(position);
          nar22.push(x);
          nar22.push(y);
          nar22.push(element.z);   //人为给樯加高度
        }
      } else {
        startLon = Cesium.Math.toRadians(element.x);
        endLon = Cesium.Math.toRadians(nArr2[0].x);
        starty = Cesium.Math.toRadians(element.y);
        endy = Cesium.Math.toRadians(nArr2[0].y);

        for (let i = 0; i < length; ++i) {
          x = Cesium.Math.lerp(element.x, nArr2[0].x, i / (length - 1));
          y = Cesium.Math.lerp(element.y, nArr2[0].y, i / (length - 1));

          lon = Cesium.Math.lerp(startLon, endLon, i / (length - 1));
          lat = Cesium.Math.lerp(starty, endy, i / (length - 1));
          position = new Cesium.Cartographic(lon, lat);
          terrainSamplePositions.push(position);
          nar22.push(x);
          nar22.push(y);
          nar22.push(element.z);   //人为给樯加高度
        }
      }
    });
    if (viewer.terrainProvider._layers) {
      Cesium.sampleTerrainMostDetailed(viewer.terrainProvider, terrainSamplePositions).then(samples => {
        for (let index = 0; index < samples.length; index++) {
          maximumHeightsARR.push(samples[index].height);
          minimumHeights.push(hhh[0] - config.height);
        }
        viewer.entities.add({
          id: "entityDMBJ",
          wall: {
            // positions: Cesium.Cartesian3.fromDegreesArray(nar22), //因为高度置换api
            positions: Cesium.Cartesian3.fromDegreesArrayHeights(nar22),
            maximumHeights: maximumHeightsARR,
            minimumHeights: minimumHeights,
            material: new Cesium.ImageMaterialProperty({
              image: excavateSide,
              repeat: new Cesium.Cartesian2(3, 3),
            }),
          },
        });
      });
    } else {
      for (let index = 0; index < terrainSamplePositions.length; index++) {
        // maximumHeightsARR.push(0);
        maximumHeightsARR.push(hhh[0]); //默认最大樯postions 贴模型绘制第一个点的高度位置
        minimumHeights.push(hhh[0] - config.height);
      }
      viewer.entities.add({
        id: "entityDMBJ",
        wall: {
          positions: Cesium.Cartesian3.fromDegreesArrayHeights(nar22),
          maximumHeights: maximumHeightsARR,
          minimumHeights: minimumHeights,
          material: new Cesium.ImageMaterialProperty({
            image: excavateSide,
            repeat: new Cesium.Cartesian2(1, 1),
          }),
        },
      });
    }
  }
  // 创建模型裁剪面
  creatModeClippingPlanes(points, tiles) {
    let clippingPlanes = [];
    var pointsLength = points.length;
    //判断是顺时针还是逆时针多边形  顺时针为负值 逆时针为正值
    let temp = ((points[1].x - points[0].x) * (points[2].y - points[0].y)) - ((points[1].y - points[0].y) * (points[2].x - points[0].x));
    //转换矩阵
    let inverseTransform = this.getInverseTransform(tiles);
    for (var i = 0; i < pointsLength; ++i) {
      let nextIndex;
      if (temp > 0) {
        nextIndex = (i + 1) % pointsLength;
      } else {
        if (i === 0) {
          nextIndex = pointsLength - 1;
        } else {
          nextIndex = i - 1;
        }
      }
      let plane = this.createPlane(points[i], points[nextIndex]);
      clippingPlanes.push(plane);
    }
    tiles.clippingPlanes = new Cesium.ClippingPlaneCollection({
      modelMatrix: inverseTransform,
      planes: clippingPlanes,
    });
  }
  /**
  * 对点进行坐标转换
  * @param point 点坐标 数组形式
  * @param inverseTransform 转换举证
  * @returns {*} ClippingPlane 裁切面
  */
  getOriginCoordinateSystemPoint(point, inverseTransform) {
    let val = point;
    return Cesium.Matrix4.multiplyByPoint(inverseTransform, val, new Cesium.Cartesian3(0, 0, 0));
  }
  /**
 * 创建裁剪面
 * @param p1 起始点
 * @param p2C3 结束点
 * @param inverseTransform 矩阵
 * @returns {*} ClippingPlane裁剪面（面法向量，点到面的垂直距离）
 */
  createPlane(p1, p2) {
    // 将仅包含经纬度信息的p1,p2，转换为相应坐标系的cartesian3对象
    var midpoint = Cesium.Cartesian3.add(
      p1,
      p2,
      new Cesium.Cartesian3()
    );
    midpoint = Cesium.Cartesian3.multiplyByScalar(midpoint, 0.5, midpoint);
    var up = Cesium.Cartesian3.normalize(midpoint, new Cesium.Cartesian3());
    //  right 实际上就是由p1指向p2的向量 （这里是p2--》p1）
    let right = Cesium.Cartesian3.subtract(p2, p1, new Cesium.Cartesian3());
    // 计算normal， right叉乘up，得到平面法向量（垂直于两个向量），这个法向量指向right的右侧
    let normal = Cesium.Cartesian3.cross(right, up, new Cesium.Cartesian3());
    normal = Cesium.Cartesian3.normalize(normal, normal);
    const originCenteredPlane = new Cesium.Plane(normal, 0.0);
    const distance = Cesium.Plane.getPointDistance(
      originCenteredPlane,
      midpoint
    );
    let plane = new Cesium.ClippingPlane(normal, distance);
    return plane;
  }
  isClockWise(latLngArr) {
    if (latLngArr.length < 3) {
      return null;
    }
    if (latLngArr[0] === latLngArr[latLngArr.length - 1]) {
      latLngArr = latLngArr.slice(0, latLngArr.length - 1);
    }
    let latMin = {
      i: -1,
      val: 100000000
    };
    for (let i = 0; i < latLngArr.length; i++) {
      let y = latLngArr[i].y;
      if (y < latMin.val) {
        latMin.val = y;
        latMin.i = i;
      }
    }
    let i1 = (latMin.i + latLngArr.length - 1) % latLngArr.length;
    let i2 = latMin.i;
    let i3 = (latMin.i + 1) % latLngArr.length;

    let v2One = {
      y: latLngArr[i2].y - latLngArr[i1].y,
      x: latLngArr[i2].x - latLngArr[i1].x
    };
    let v3Two = {
      y: latLngArr[i3].y - latLngArr[i2].y,
      x: latLngArr[i3].x - latLngArr[i2].x
    };
    let result = (v3Two.x * v2One.y) - (v2One.x * v3Two.y);
    // result>0 3-2在2-1的顺时针方向 result<0 3-2在2-1的逆时针方向 result==0 3-2和2-1共线，可能同向也可能反向
    return result === 0 ? (latLngArr[i3].x < latLngArr[i1].x) : (result > 0);
  }
  // 计算矩阵
  getInverseTransform(tileSet) {
    let transform;
    let tmp = tileSet.root.transform;
    if ((tmp && tmp.equals(Cesium.Matrix4.IDENTITY)) || !tmp) {
      // 如果root.transform不存在，则3DTiles的原点变成了boundingSphere.center
      transform = Cesium.Transforms.eastNorthUpToFixedFrame(tileSet.boundingSphere.center);
    } else {
      transform = Cesium.Matrix4.fromArray(tileSet.root.transform);
    }
    return Cesium.Matrix4.inverseTransformation(transform, new Cesium.Matrix4());
  }
}

export {
  excavateTerrain
};

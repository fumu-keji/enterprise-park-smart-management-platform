<template>
  <echart-render
    ref="renderRef"
    :options="renderOptions"
    :chartModel="renderModel"
  />
</template>
<script setup>
import { ref, useAttrs, onMounted } from "vue";
import * as echarts from "echarts/core";
const attrs = useAttrs();
let renderRef = ref(null);
let renderOptions = ref(null);
let renderModel = ref("");
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["电力消耗", "水资源消耗", "燃气消耗"],
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: [
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月",
      ],
    },
    yAxis: {
      type: "value",
      name: "消耗量",
    },
    series: [
      {
        name: "电力消耗",
        type: "line",
        stack: "Total",
        data: [120, 132, 101, 134, 90, 230, 210, 132, 101, 134, 90, 230],
        smooth: true,
        lineStyle: {
          width: 3,
          color: "#5470c6",
        },
        areaStyle: {
          color: "#5470c6",
          opacity: 0.1,
        },
      },
      {
        name: "水资源消耗",
        type: "line",
        stack: "Total",
        data: [220, 182, 191, 234, 290, 330, 310, 182, 191, 234, 290, 330],
        smooth: true,
        lineStyle: {
          width: 3,
          color: "#91cc75",
        },
        areaStyle: {
          color: "#91cc75",
          opacity: 0.1,
        },
      },
      {
        name: "燃气消耗",
        type: "line",
        stack: "Total",
        data: [150, 232, 201, 154, 190, 330, 410, 232, 201, 154, 190, 330],
        smooth: true,
        lineStyle: {
          width: 3,
          color: "#fac858",
        },
        areaStyle: {
          color: "#fac858",
          opacity: 0.1,
        },
      },
    ],
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderModel.value = attrs.darkModel ? "dark" : "light";
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>

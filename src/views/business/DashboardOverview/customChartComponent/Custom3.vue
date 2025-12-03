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
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },
    grid: {
      top: 30,
      right: 20,
      bottom: 30,
      left: 50,
    },
    legend: {
      data: ["进入", "离开"],
      right: 10,
      top: 0,
    },
    xAxis: {
      type: "category",
      data: ["8:00", "10:00", "12:00", "14:00", "16:00", "18:00"],
      axisLine: {
        lineStyle: {
          color: "#E0E6F1",
        },
      },
      axisLabel: {
        color: "#606266",
      },
    },
    yAxis: {
      type: "value",
      axisLine: {
        show: false,
      },
      axisLabel: {
        color: "#606266",
      },
      splitLine: {
        lineStyle: {
          color: "#E0E6F1",
          type: "dashed",
        },
      },
    },
    series: [
      {
        name: "进入",
        type: "bar",
        stack: "total",
        barWidth: "40%",
        data: [32, 45, 29, 37, 42, 28],
        itemStyle: {
          color: "#67C23A",
        },
      },
      {
        name: "离开",
        type: "bar",
        stack: "total",
        barWidth: "40%",
        data: [25, 38, 35, 28, 36, 48],
        itemStyle: {
          color: "#F56C6C",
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

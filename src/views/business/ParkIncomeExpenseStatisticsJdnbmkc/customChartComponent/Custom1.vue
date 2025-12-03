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
    legend: {
      data: ["收入", "支出", "净收益"],
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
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
      axisLabel: {
        formatter: "{value} 万元",
      },
    },
    series: [
      {
        name: "收入",
        type: "bar",
        stack: "total",
        emphasis: {
          focus: "series",
        },
        itemStyle: {
          color: "#67c23a",
        },
        data: [320, 302, 341, 374, 390, 450, 420, 432, 401, 454, 390, 382],
      },
      {
        name: "支出",
        type: "bar",
        stack: "total",
        emphasis: {
          focus: "series",
        },
        itemStyle: {
          color: "#f56c6c",
        },
        data: [180, 190, 200, 210, 190, 230, 210, 230, 220, 230, 210, 195],
      },
      {
        name: "净收益",
        type: "line",
        emphasis: {
          focus: "series",
        },
        itemStyle: {
          color: "#409eff",
        },
        data: [140, 112, 141, 164, 200, 220, 210, 202, 181, 224, 180, 187],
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

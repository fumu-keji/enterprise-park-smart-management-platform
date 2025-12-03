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
      axisPointer: {
        type: "shadow",
      },
    },
    legend: {
      data: ["A区", "B区", "C区", "D区"],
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
      name: "人流量(人次)",
    },
    series: [
      {
        name: "A区",
        type: "bar",
        stack: "total",
        emphasis: {
          focus: "series",
        },
        data: [320, 302, 341, 374, 390, 450, 420, 432, 401, 454, 390, 330],
        itemStyle: {
          color: "#5470c6",
        },
      },
      {
        name: "B区",
        type: "bar",
        stack: "total",
        emphasis: {
          focus: "series",
        },
        data: [120, 132, 101, 134, 190, 230, 210, 232, 201, 154, 190, 130],
        itemStyle: {
          color: "#91cc75",
        },
      },
      {
        name: "C区",
        type: "bar",
        stack: "total",
        emphasis: {
          focus: "series",
        },
        data: [220, 182, 191, 234, 290, 330, 310, 332, 301, 334, 290, 230],
        itemStyle: {
          color: "#fac858",
        },
      },
      {
        name: "D区",
        type: "bar",
        stack: "total",
        emphasis: {
          focus: "series",
        },
        data: [150, 212, 201, 154, 190, 330, 410, 332, 301, 334, 290, 330],
        itemStyle: {
          color: "#ee6666",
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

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
    },
    legend: {
      data: ["2022年", "2023年"],
    },
    radar: {
      indicator: [
        {
          name: "空气质量",
          max: 100,
        },
        {
          name: "噪音控制",
          max: 100,
        },
        {
          name: "温度适宜",
          max: 100,
        },
        {
          name: "湿度控制",
          max: 100,
        },
        {
          name: "光照舒适",
          max: 100,
        },
        {
          name: "绿化覆盖",
          max: 100,
        },
      ],
    },
    series: [
      {
        name: "环境指标",
        type: "radar",
        data: [
          {
            value: [85, 90, 80, 88, 92, 95],
            name: "2022年",
            areaStyle: {
              color: "rgba(84, 112, 198, 0.2)",
            },
            lineStyle: {
              color: "#5470c6",
            },
          },
          {
            value: [95, 80, 95, 90, 93, 90],
            name: "2023年",
            areaStyle: {
              color: "rgba(145, 204, 117, 0.2)",
            },
            lineStyle: {
              color: "#91cc75",
            },
          },
        ],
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

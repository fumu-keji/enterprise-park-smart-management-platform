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
      trigger: "item",
    },
    legend: {
      orient: "vertical",
      left: "left",
    },
    series: [
      {
        name: "设备状态",
        type: "pie",
        radius: "50%",
        data: [
          {
            value: 735,
            name: "正常运行",
          },
          {
            value: 310,
            name: "待维护",
          },
          {
            value: 234,
            name: "故障停机",
          },
          {
            value: 135,
            name: "检修中",
          },
          {
            value: 548,
            name: "备用设备",
          },
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
        },
        itemStyle: {
          color: function (params) {
            const colorList = [
              "#5470c6",
              "#91cc75",
              "#ee6666",
              "#fac858",
              "#73c0de",
            ];
            return colorList[params.dataIndex];
          },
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

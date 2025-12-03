<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text=" 园区运营监控中心 "
        />
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <date-picker-component
            ref="date_picker_1"
            id="date_picker_1"
            class="date_picker_1"
            :isFormOrSearch="false"
            placeholder="选择日期"
            :editable="true"
            v-model="modelOption.date_picker_1"
          />
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            buttonText="数据刷新"
          />
          <!-- 清空 -->
          <button-component
            id="button_2"
            ref="button_2"
            class="button_2"
            buttonText="清空"
          />
        </flex-component>
      </flex-component>
      <flex-component id="flex_3" ref="flex_3" class="flex_3">
        <normal-component id="normal_2" ref="normal_2" class="normal_2">
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <image-component
              id="image_1"
              ref="image_1"
              class="image_1"
              fit=""
              src="8293837581582374.png"
            />
            <normal-component id="normal_3" ref="normal_3" class="normal_3">
              <text-component
                id="text_2"
                ref="text_2"
                class="text_2"
                text="今日访客总数"
              />
              <text-component
                id="text_3"
                ref="text_3"
                class="text_3"
                text="328"
              />
            </normal-component>
          </flex-component>
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text="同比昨日"
            />
            <text-component
              id="text_5"
              ref="text_5"
              class="text_5"
              text="+12.5%"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_4" ref="normal_4" class="normal_4">
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="8293837839532070.png"
            />
            <normal-component id="normal_5" ref="normal_5" class="normal_5">
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="车位实时使用率"
              />
              <text-component
                id="text_7"
                ref="text_7"
                class="text_7"
                text="78.3%"
              />
            </normal-component>
          </flex-component>
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <text-component
              id="text_8"
              ref="text_8"
              class="text_8"
              text="剩余车位"
            />
            <text-component
              id="text_9"
              ref="text_9"
              class="text_9"
              text="43个"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_6" ref="normal_6" class="normal_6">
          <flex-component id="flex_8" ref="flex_8" class="flex_8">
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="8293837581582374.png"
            />
            <normal-component id="normal_7" ref="normal_7" class="normal_7">
              <text-component
                id="text_10"
                ref="text_10"
                class="text_10"
                text="未处理告警数量"
              />
              <text-component
                id="text_11"
                ref="text_11"
                class="text_11"
                text="12"
              />
            </normal-component>
          </flex-component>
          <flex-component id="flex_9" ref="flex_9" class="flex_9">
            <text-component
              id="text_12"
              ref="text_12"
              class="text_12"
              text="高优先级"
            />
            <text-component
              id="text_13"
              ref="text_13"
              class="text_13"
              text="3个"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_8" ref="normal_8" class="normal_8">
          <flex-component id="flex_10" ref="flex_10" class="flex_10">
            <image-component
              id="image_4"
              ref="image_4"
              class="image_4"
              fit=""
              src="8293837839532070.png"
            />
            <normal-component id="normal_9" ref="normal_9" class="normal_9">
              <text-component
                id="text_14"
                ref="text_14"
                class="text_14"
                text="设备报修完成率"
              />
              <text-component
                id="text_15"
                ref="text_15"
                class="text_15"
                text="92.7%"
              />
            </normal-component>
          </flex-component>
          <flex-component id="flex_11" ref="flex_11" class="flex_11">
            <text-component
              id="text_16"
              ref="text_16"
              class="text_16"
              text="待处理工单"
            />
            <text-component
              id="text_17"
              ref="text_17"
              class="text_17"
              text="5个"
            />
          </flex-component>
        </normal-component>
      </flex-component>
      <flex-component id="flex_12" ref="flex_12" class="flex_12">
        <flex-component id="flex_13" ref="flex_13" class="flex_13">
          <card-component
            id="card_1"
            class="card_1"
            shadow="always"
            title="访客趋势统计"
            headerColor="#000"
            :headerShow="true"
          >
            <custom-1 class="custom_1" />
          </card-component>
          <card-component
            id="card_2"
            class="card_2"
            shadow="always"
            title="告警类型分布"
            headerColor="#000"
            :headerShow="true"
          >
            <custom-2 class="custom_2" />
          </card-component>
        </flex-component>
        <card-component
          id="card_3"
          class="card_3"
          shadow="always"
          title="园区实景地图"
          headerColor="#000"
          :headerShow="true"
        >
          <three-dimensional-map-component
            id="three_dimensional_map_1"
            class="three_dimensional_map_1"
            ref="three_dimensional_map_1"
            :mapAttribute="threeDimensionalMap1Mapattribute"
          />
          <template #operateButtonBox>
            <button-component
              plain
              type="primary"
              icon=""
              compSize="default"
              buttonText="切换视图"
            />
          </template>
        </card-component>
        <flex-component id="flex_14" ref="flex_14" class="flex_14">
          <card-component
            id="card_4"
            class="card_4"
            shadow="always"
            title="车辆进出统计"
            headerColor="#000"
            :headerShow="true"
          >
            <custom-3 class="custom_3" />
            <template #operateButtonBox>
              <button-component
                type="default"
                icon=""
                compSize="default"
                buttonText="查看全部"
                @click="card4ClickButtonYntmdd"
              />
            </template>
          </card-component>
          <card-component
            id="card_5"
            class="card_5"
            shadow="always"
            title="最新动态记录"
            headerColor="#000"
            :headerShow="true"
          >
            <normal-component id="normal_10" ref="normal_10" class="normal_10">
              <normal-component
                id="normal_11"
                ref="normal_11"
                class="normal_11"
              >
                <flex-component id="flex_15" ref="flex_15" class="flex_15">
                  <flex-component id="flex_16" ref="flex_16" class="flex_16">
                    <tag-component
                      id="tag_1"
                      ref="tag_1"
                      class="tag_1"
                      type="success"
                      tagText="访客"
                    />
                    <text-component
                      id="text_18"
                      ref="text_18"
                      class="text_18"
                      text="张先生预约到访"
                    />
                  </flex-component>
                  <text-component
                    id="text_19"
                    ref="text_19"
                    class="text_19"
                    text="10:25"
                  />
                </flex-component>
                <text-component
                  id="text_20"
                  ref="text_20"
                  class="text_20"
                  text="预计到访时间: 14:30, 访问地点: B栋3层"
                />
              </normal-component>
              <normal-component
                id="normal_12"
                ref="normal_12"
                class="normal_12"
              >
                <flex-component id="flex_17" ref="flex_17" class="flex_17">
                  <flex-component id="flex_18" ref="flex_18" class="flex_18">
                    <tag-component
                      id="tag_2"
                      ref="tag_2"
                      class="tag_2"
                      tagText="车辆"
                    />
                    <text-component
                      id="text_21"
                      ref="text_21"
                      class="text_21"
                      text="粤B12345进入园区"
                    />
                  </flex-component>
                  <text-component
                    id="text_22"
                    ref="text_22"
                    class="text_22"
                    text="10:18"
                  />
                </flex-component>
                <text-component
                  id="text_23"
                  ref="text_23"
                  class="text_23"
                  text="入口: 南门, 停车位置: A区12号"
                />
              </normal-component>
              <normal-component
                id="normal_13"
                ref="normal_13"
                class="normal_13"
              >
                <flex-component id="flex_19" ref="flex_19" class="flex_19">
                  <flex-component id="flex_20" ref="flex_20" class="flex_20">
                    <tag-component
                      id="tag_3"
                      ref="tag_3"
                      class="tag_3"
                      type="danger"
                      tagText="告警"
                    />
                    <text-component
                      id="text_24"
                      ref="text_24"
                      class="text_24"
                      text="C区烟感报警"
                    />
                  </flex-component>
                  <text-component
                    id="text_25"
                    ref="text_25"
                    class="text_25"
                    text="10:05"
                  />
                </flex-component>
                <text-component
                  id="text_26"
                  ref="text_26"
                  class="text_26"
                  text="位置: C栋2层走廊, 状态: 处理中"
                />
              </normal-component>
              <normal-component
                id="normal_14"
                ref="normal_14"
                class="normal_14"
              >
                <flex-component id="flex_21" ref="flex_21" class="flex_21">
                  <flex-component id="flex_22" ref="flex_22" class="flex_22">
                    <tag-component
                      id="tag_4"
                      ref="tag_4"
                      class="tag_4"
                      type="warning"
                      tagText="报修"
                    />
                    <text-component
                      id="text_27"
                      ref="text_27"
                      class="text_27"
                      text="电梯维修完成"
                    />
                  </flex-component>
                  <text-component
                    id="text_28"
                    ref="text_28"
                    class="text_28"
                    text="09:45"
                  />
                </flex-component>
                <text-component
                  id="text_29"
                  ref="text_29"
                  class="text_29"
                  text="位置: A栋3号电梯, 维修人员: 李工"
                />
              </normal-component>
              <normal-component
                id="normal_15"
                ref="normal_15"
                class="normal_15"
              >
                <flex-component id="flex_23" ref="flex_23" class="flex_23">
                  <flex-component id="flex_24" ref="flex_24" class="flex_24">
                    <tag-component
                      id="tag_5"
                      ref="tag_5"
                      class="tag_5"
                      type="success"
                      tagText="访客"
                    />
                    <text-component
                      id="text_30"
                      ref="text_30"
                      class="text_30"
                      text="王女士离开园区"
                    />
                  </flex-component>
                  <text-component
                    id="text_31"
                    ref="text_31"
                    class="text_31"
                    text="09:30"
                  />
                </flex-component>
                <text-component
                  id="text_32"
                  ref="text_32"
                  class="text_32"
                  text="访问时长: 1小时25分钟, 出口: 东门"
                />
              </normal-component>
            </normal-component>
          </card-component>
        </flex-component>
      </flex-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./DashboardOverview";
import mixinConfig from "./DashboardOverviewConfig";
import Custom3 from "./customChartComponent/Custom3.vue";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "DashboardOverview",
  components: {
    Custom3,
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        date_picker_1: "",
      },
      threeDimensionalMap1Mapattribute: {
        mapToggleAttr: {
          bottom: 5,
          show: true,
          right: 1,
        },
        baseLayerSource: "mapWorld",
        toolBarAttr: {
          area: true,
          length: true,
          profileAnalysis: true,
          draw: true,
          right: 1,
          heightAnalysis: true,
          visualAnalysis: true,
          top: 5,
          floodAnalysis: true,
          fieldAnalysis: true,
          clipModelAnalysis: true,
          height: true,
        },
        defaultRoll: "359.963026",
        defaultX: "119.098799",
        showTerrain: true,
        defaultModel: "buildGroup",
        baseLayerToken: "03dd8495c94ffa92a3f1ffe4ed647be8",
        terrainExaggeration: 1,
        maximumZoomDistance: "50000000",
        defaultPitch: "-25.238123",
        defaultHeading: "347.0101989",
        coordinateAttr: {
          bottom: 5,
          show: true,
          left: 0,
        },
        minimumZoomDistance: "1",
        defaultY: "25.356830",
        defaultZ: "214.637368",
      },
    };
  },
  created() {},
  watch: {},
  mounted() {},
  methods: {
    card4Click(eventParam) {
      this[`card4ClickButton${eventParam}`]();
    },

    /**
     * 跳转页面
     */
    card4ClickButtonYntmdd() {
      // 当前页面跳转
      this.$router.push({ name: "VehicleManagement" });
    },
  },
};
</script>
<style lang="less" scoped>
.page_1 {
  min-width: 1300px;
  height: 100%;
  overflow: auto;
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  overflow: auto;
  .normal_1 {
    padding: 20px;
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .flex_1 {
      margin: 0px 0px 15px 0px;
      align-items: center;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 15px;
      justify-content: space-between;
      .text_1 {
        font-size: 18px;
        box-sizing: border-box;
        color: #303133;
        font-weight: bold;
        display: flex;
      }
      .flex_2 {
        box-sizing: border-box;
        align-items: center;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        :deep(.date_picker_1) {
          width: 180px;
          box-sizing: border-box;
        }
        .button_1 {
          box-sizing: border-box;
          margin-left: 10px;
        }
        .button_2 {
          box-sizing: border-box;
          margin-left: 10px;
        }
      }
    }
    .flex_3 {
      margin: 0px 0px 15px 0px;
      flex-wrap: nowrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 15px;
      justify-content: space-between;
      .normal_2 {
        padding: 15px;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        width: 24%;
        box-sizing: border-box;
        height: 120px;
        .flex_4 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .image_1 {
            width: 40px;
            box-sizing: border-box;
            height: 40px;
          }
          .normal_3 {
            margin: 0px 0px 0px 10px;
            box-sizing: border-box;
            margin-left: 10px;
            .text_2 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .text_3 {
              margin: 5px 0px 0px 0px;
              color: #303133;
              display: flex;
              box-sizing: border-box;
              font-size: 24px;
              font-weight: bold;
              margin-top: 5px;
            }
          }
        }
        .flex_5 {
          margin: 15px 0px 0px 0px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          margin-top: 15px;
          .text_4 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: flex;
          }
          .text_5 {
            font-size: 12px;
            box-sizing: border-box;
            color: #67c23a;
            display: flex;
          }
        }
      }
      .normal_4 {
        padding: 15px;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        width: 24%;
        box-sizing: border-box;
        height: 120px;
        .flex_6 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .image_2 {
            width: 40px;
            box-sizing: border-box;
            height: 40px;
          }
          .normal_5 {
            margin: 0px 0px 0px 10px;
            box-sizing: border-box;
            margin-left: 10px;
            .text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .text_7 {
              margin: 5px 0px 0px 0px;
              color: #303133;
              display: flex;
              box-sizing: border-box;
              font-size: 24px;
              font-weight: bold;
              margin-top: 5px;
            }
          }
        }
        .flex_7 {
          margin: 15px 0px 0px 0px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          margin-top: 15px;
          .text_8 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: flex;
          }
          .text_9 {
            font-size: 12px;
            box-sizing: border-box;
            color: #409eff;
            display: flex;
          }
        }
      }
      .normal_6 {
        padding: 15px;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        width: 24%;
        box-sizing: border-box;
        height: 120px;
        .flex_8 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .image_3 {
            width: 40px;
            box-sizing: border-box;
            height: 40px;
          }
          .normal_7 {
            margin: 0px 0px 0px 10px;
            box-sizing: border-box;
            margin-left: 10px;
            .text_10 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .text_11 {
              margin: 5px 0px 0px 0px;
              color: #303133;
              display: flex;
              box-sizing: border-box;
              font-size: 24px;
              font-weight: bold;
              margin-top: 5px;
            }
          }
        }
        .flex_9 {
          margin: 15px 0px 0px 0px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          margin-top: 15px;
          .text_12 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: flex;
          }
          .text_13 {
            font-size: 12px;
            box-sizing: border-box;
            color: #f56c6c;
            display: flex;
          }
        }
      }
      .normal_8 {
        padding: 15px;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        width: 24%;
        box-sizing: border-box;
        height: 120px;
        .flex_10 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .image_4 {
            width: 40px;
            box-sizing: border-box;
            height: 40px;
          }
          .normal_9 {
            margin: 0px 0px 0px 10px;
            box-sizing: border-box;
            margin-left: 10px;
            .text_14 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .text_15 {
              margin: 5px 0px 0px 0px;
              color: #303133;
              display: flex;
              box-sizing: border-box;
              font-size: 24px;
              font-weight: bold;
              margin-top: 5px;
            }
          }
        }
        .flex_11 {
          margin: 15px 0px 0px 0px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          margin-top: 15px;
          .text_16 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: flex;
          }
          .text_17 {
            font-size: 12px;
            box-sizing: border-box;
            color: #e6a23c;
            display: flex;
          }
        }
      }
    }
    .flex_12 {
      flex-wrap: nowrap;
      display: flex;
      gap: 15px;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      height: calc(100% - 170px);
      .flex_13 {
        flex-wrap: nowrap;
        flex-direction: column;
        display: flex;
        gap: 15px;
        width: 25%;
        box-sizing: border-box;
        justify-content: flex-start;
        height: 100%;
        .card_1 {
          overflow-x: hidden;
          overflow-y: hidden;
          border-radius: 4px;
          width: 100%;
          box-sizing: border-box;
          height: 48%;
          .custom_1 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
        .card_2 {
          overflow-x: hidden;
          overflow-y: hidden;
          border-radius: 4px;
          width: 100%;
          box-sizing: border-box;
          height: 48%;
          .custom_2 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
      .card_3 {
        overflow-x: hidden;
        overflow-y: hidden;
        border-radius: 4px;
        width: 50%;
        box-sizing: border-box;
        height: 97%;
        .three_dimensional_map_1 {
          width: 100%;
          box-sizing: border-box;
          position: relative;
          height: 100%;
        }
      }
      .flex_14 {
        flex-wrap: nowrap;
        flex-direction: column;
        display: flex;
        gap: 15px;
        width: 25%;
        box-sizing: border-box;
        justify-content: flex-start;
        height: 100%;
        .card_4 {
          overflow-x: hidden;
          overflow-y: hidden;
          border-radius: 4px;
          width: 100%;
          box-sizing: border-box;
          height: 48%;
          .custom_3 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
        .card_5 {
          overflow-x: hidden;
          overflow-y: hidden;
          border-radius: 4px;
          width: 100%;
          box-sizing: border-box;
          height: 48%;
          .normal_10 {
            width: 100%;
            box-sizing: border-box;
            overflow-y: auto;
            height: 100%;
            .normal_11 {
              padding: 10px 0;
              box-sizing: border-box;
              border-bottom: 1px solid #ebeef5;
              .flex_15 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: space-between;
                display: flex;
                .flex_16 {
                  box-sizing: border-box;
                  align-items: center;
                  flex-wrap: nowrap;
                  justify-content: flex-start;
                  display: flex;
                  .tag_1 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .text_18 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #333333;
                    font-weight: bold;
                    display: flex;
                  }
                }
                .text_19 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #909399;
                  display: flex;
                }
              }
              .text_20 {
                margin: 5px 0px 0px 0px;
                color: #606266;
                display: flex;
                font-size: 12px;
                box-sizing: border-box;
                margin-top: 5px;
              }
            }
            .normal_12 {
              padding: 10px 0;
              box-sizing: border-box;
              border-bottom: 1px solid #ebeef5;
              .flex_17 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: space-between;
                display: flex;
                .flex_18 {
                  box-sizing: border-box;
                  align-items: center;
                  flex-wrap: nowrap;
                  justify-content: flex-start;
                  display: flex;
                  .tag_2 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .text_21 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #333333;
                    font-weight: bold;
                    display: flex;
                  }
                }
                .text_22 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #909399;
                  display: flex;
                }
              }
              .text_23 {
                margin: 5px 0px 0px 0px;
                color: #606266;
                display: flex;
                font-size: 12px;
                box-sizing: border-box;
                margin-top: 5px;
              }
            }
            .normal_13 {
              padding: 10px 0;
              box-sizing: border-box;
              border-bottom: 1px solid #ebeef5;
              .flex_19 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: space-between;
                display: flex;
                .flex_20 {
                  box-sizing: border-box;
                  align-items: center;
                  flex-wrap: nowrap;
                  justify-content: flex-start;
                  display: flex;
                  .tag_3 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .text_24 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #333333;
                    font-weight: bold;
                    display: flex;
                  }
                }
                .text_25 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #909399;
                  display: flex;
                }
              }
              .text_26 {
                margin: 5px 0px 0px 0px;
                color: #606266;
                display: flex;
                font-size: 12px;
                box-sizing: border-box;
                margin-top: 5px;
              }
            }
            .normal_14 {
              padding: 10px 0;
              box-sizing: border-box;
              border-bottom: 1px solid #ebeef5;
              .flex_21 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: space-between;
                display: flex;
                .flex_22 {
                  box-sizing: border-box;
                  align-items: center;
                  flex-wrap: nowrap;
                  justify-content: flex-start;
                  display: flex;
                  .tag_4 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .text_27 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #333333;
                    font-weight: bold;
                    display: flex;
                  }
                }
                .text_28 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #909399;
                  display: flex;
                }
              }
              .text_29 {
                margin: 5px 0px 0px 0px;
                color: #606266;
                display: flex;
                font-size: 12px;
                box-sizing: border-box;
                margin-top: 5px;
              }
            }
            .normal_15 {
              padding: 10px 0;
              box-sizing: border-box;
              border-bottom: 1px solid #ebeef5;
              .flex_23 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: space-between;
                display: flex;
                .flex_24 {
                  box-sizing: border-box;
                  align-items: center;
                  flex-wrap: nowrap;
                  justify-content: flex-start;
                  display: flex;
                  .tag_5 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .text_30 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #333333;
                    font-weight: bold;
                    display: flex;
                  }
                }
                .text_31 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #909399;
                  display: flex;
                }
              }
              .text_32 {
                margin: 5px 0px 0px 0px;
                color: #606266;
                display: flex;
                font-size: 12px;
                box-sizing: border-box;
                margin-top: 5px;
              }
            }
          }
        }
      }
    }
  }
}
</style>

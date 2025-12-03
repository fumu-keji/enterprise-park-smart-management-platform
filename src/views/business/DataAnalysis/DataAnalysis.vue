<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text=" 数据统计分析 "
        />
      </flex-component>
      <flex-component id="flex_2" ref="flex_2" class="flex_2">
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <image-component
            id="image_1"
            ref="image_1"
            class="image_1"
            fit=""
            src="8293837581582374.png"
          />
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text=" 生成报表数 "
            />
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              text=" 128 "
            />
          </flex-component>
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <image-component
            id="image_2"
            ref="image_2"
            class="image_2"
            fit=""
            src="8293837839532070.png"
          />
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text=" 数据总量 "
            />
            <text-component
              id="text_5"
              ref="text_5"
              class="text_5"
              text=" 24,568 "
            />
          </flex-component>
        </flex-component>
        <flex-component id="flex_7" ref="flex_7" class="flex_7">
          <image-component
            id="image_3"
            ref="image_3"
            class="image_3"
            fit=""
            src="8293837581582374.png"
          />
          <flex-component id="flex_8" ref="flex_8" class="flex_8">
            <text-component
              id="text_6"
              ref="text_6"
              class="text_6"
              text=" 分析任务数 "
            />
            <text-component
              id="text_7"
              ref="text_7"
              class="text_7"
              text=" 56 "
            />
          </flex-component>
        </flex-component>
      </flex-component>
      <card-component
        id="card_1"
        class="card_1"
        shadow="always"
        title="分析条件设置"
        headerColor="#000"
        :headerShow="true"
      >
        <normal-component id="normal_2" ref="normal_2" class="normal_2">
          <div id="search_1" class="search_1 search-render-box">
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 75px"> 数据类型 </span>
              <select-component
                ref="select_1"
                id="select_1"
                class="select_1"
                placeholder="请选择数据类型"
                :compReadonly="false"
                v-model="modelOption.select_1"
                :optionItem="select1OptionItemsList"
              />
            </div>
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 75px"> 时间范围 </span>
              <date-range-picker-component
                ref="date_range_picker_1"
                id="date_range_picker_1"
                class="date_range_picker_1"
                :editable="true"
                v-model:value="modelOption.date_range_picker_1"
              />
            </div>
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 75px"> 分析维度 </span>
              <select-component
                ref="select_2"
                id="select_2"
                class="select_2"
                placeholder="请选择分析维度"
                :compReadonly="false"
                v-model="modelOption.select_2"
                :optionItem="select2OptionItemsList"
              />
            </div>
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 75px"> 图表类型 </span>
              <select-component
                ref="select_3"
                id="select_3"
                class="select_3"
                placeholder="请选择图表类型"
                :compReadonly="false"
                v-model="modelOption.select_3"
                :optionItem="select3OptionItemsList"
              />
            </div>
            <div class="search-button-box default">
              <button-component
                compSize="default"
                type="primary"
                icon="Search"
                buttonText="查询"
              />
              <button-component
                :plain="true"
                compSize="default"
                type="default"
                icon="Refresh"
                buttonText="重置"
              />
            </div>
          </div>
        </normal-component>
      </card-component>
      <flex-component id="flex_9" ref="flex_9" class="flex_9">
        <card-component
          id="card_2"
          class="card_2"
          shadow="always"
          title="园区人流量趋势分析"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <custom-1 class="custom_1" />
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="primary"
              icon=""
              compSize="default"
              buttonText="查看详情"
            />
          </template>
        </card-component>
        <card-component
          id="card_3"
          class="card_3"
          shadow="always"
          title="能源消耗趋势分析"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <custom-2 class="custom_2" />
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="primary"
              icon=""
              compSize="default"
              buttonText="查看详情"
            />
          </template>
        </card-component>
        <card-component
          id="card_4"
          class="card_4"
          shadow="always"
          title="设备运行状态分布"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_5" ref="normal_5" class="normal_5">
            <custom-3 class="custom_3" />
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="primary"
              icon=""
              compSize="default"
              buttonText="查看详情"
            />
          </template>
        </card-component>
        <card-component
          id="card_5"
          class="card_5"
          shadow="always"
          title="环境监测多维度分析"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_6" ref="normal_6" class="normal_6">
            <custom-4 class="custom_4" />
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="primary"
              icon=""
              compSize="default"
              buttonText="查看详情"
            />
          </template>
        </card-component>
      </flex-component>
      <card-component
        id="card_6"
        class="card_6"
        shadow="always"
        title="报表模板选择"
        headerColor="#000"
        :headerShow="true"
      >
        <div id="card_list_1" class="card_list_1 card-list-reader-box">
          <template v-if="cardList1List.length">
            <div
              class="card-list-item always cursors"
              v-for="(item, index) in cardList1List"
              :style="$cardStyle(20, 4, '', 8)"
              :key="index"
            >
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
                <flex-component id="flex_10" ref="flex_10" class="flex_10">
                  <image-component
                    id="image_4"
                    ref="image_4"
                    class="image_4"
                    fit=""
                    src="8293837581582374.png"
                  />
                  <text-component
                    id="text_8"
                    ref="text_8"
                    class="text_8"
                    text="园区人流量分析模板"
                  />
                </flex-component>
                <normal-component id="normal_8" ref="normal_8" class="normal_8">
                  <text-component
                    id="text_9"
                    ref="text_9"
                    class="text_9"
                    text="分析园区各区域人流量分布及变化趋势"
                  />
                </normal-component>
                <flex-component id="flex_11" ref="flex_11" class="flex_11">
                  <tag-component
                    id="tag_1"
                    ref="tag_1"
                    class="tag_1"
                    type="success"
                    tagText="人流量分析"
                  />
                  <button-component
                    id="button_1"
                    ref="button_1"
                    class="button_1"
                    buttonText="使用"
                    :plain="true"
                  />
                </flex-component>
              </normal-component>
            </div>
            <el-pagination
              class="custom-pagination-small"
              background
              layout="total, sizes, prev, pager, next, jumper"
              :popper-class="$setPopperClass()"
              :total="cardList1Total"
              v-model:page-size="cardList1PageSize"
              :page-sizes="[8, 16, 24, 32, 40]"
              v-model:current-page="cardList1PageNumber"
            >
            </el-pagination>
          </template>
          <el-empty v-else :size="200" />
        </div>
      </card-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./DataAnalysis";
import mixinConfig from "./DataAnalysisConfig";
import Custom4 from "./customChartComponent/Custom4.vue";
import Custom3 from "./customChartComponent/Custom3.vue";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "DataAnalysis",
  components: {
    Custom4,
    Custom3,
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        select_3: "",
        select_2: "",
        select_1: "",
        date_range_picker_1: "",
      },
      cardList1List: [
        {
          image_4: "8293837581582374.png",
          tag_1: "人流量分析",
          text_9: "分析园区各区域人流量分布及变化趋势",
          text_8: "园区人流量分析模板",
        },
        {
          image_4: "8293837839532070.png",
          tag_1: "能源分析",
          text_9: "分析园区水电气等能源消耗情况",
          text_8: "能源消耗分析模板",
        },
        {
          image_4: "8293837581582374.png",
          tag_1: "设备分析",
          text_9: "分析园区各类设备运行状态及故障情况",
          text_8: "设备运行状态模板",
        },
        {
          image_4: "8293837839532070.png",
          tag_1: "环境分析",
          text_9: "分析园区空气质量、噪音等环境指标",
          text_8: "环境监测分析模板",
        },
        {
          image_4: "8293837581582374.png",
          tag_1: "安防分析",
          text_9: "分析园区安防监控覆盖及告警情况",
          text_8: "安防监控分析模板",
        },
        {
          image_4: "8293837839532070.png",
          tag_1: "车辆分析",
          text_9: "分析园区车辆进出及停车情况",
          text_8: "车辆管理分析模板",
        },
        {
          image_4: "8293837581582374.png",
          tag_1: "物业分析",
          text_9: "分析园区物业服务质量及满意度",
          text_8: "物业服务分析模板",
        },
        {
          image_4: "8293837839532070.png",
          tag_1: "综合分析",
          text_9: "园区综合运营数据多维度分析",
          text_8: "综合运营分析模板",
        },
      ],
      cardList1PageNumber: 1,
      cardList1PageSize: 8,
      cardList1Total: 8,
    };
  },
  created() {},
  watch: {},
  mounted() {},
  methods: {
    cardList1Mounted() {},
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
    }
    .flex_2 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: space-between;
      .flex_3 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        display: flex;
        width: 32%;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_1 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .flex_4 {
          box-sizing: border-box;
          flex-wrap: nowrap;
          flex-direction: column;
          justify-content: flex-start;
          display: flex;
          .text_2 {
            margin: 0px 0px 5px 0px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 5px;
          }
          .text_3 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_5 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        display: flex;
        width: 32%;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_2 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .flex_6 {
          box-sizing: border-box;
          flex-wrap: nowrap;
          flex-direction: column;
          justify-content: flex-start;
          display: flex;
          .text_4 {
            margin: 0px 0px 5px 0px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 5px;
          }
          .text_5 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_7 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        display: flex;
        width: 32%;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_3 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .flex_8 {
          box-sizing: border-box;
          flex-wrap: nowrap;
          flex-direction: column;
          justify-content: flex-start;
          display: flex;
          .text_6 {
            margin: 0px 0px 5px 0px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 5px;
          }
          .text_7 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
    }
    .card_1 {
      width: 100%;
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      .normal_2 {
        width: 100%;
        box-sizing: border-box;
        .search_1 {
          width: 100%;
          padding: 15px 15px 0px 0px;
          background-color: #fff;
          box-sizing: border-box;
          .select_1 {
            box-sizing: border-box;
          }
          :deep(.date_range_picker_1) {
            box-sizing: border-box;
          }
          .select_2 {
            box-sizing: border-box;
          }
          .select_3 {
            box-sizing: border-box;
          }
        }
      }
    }
    .flex_9 {
      width: 100%;
      box-sizing: border-box;
      flex-wrap: wrap;
      justify-content: space-between;
      display: flex;
      .card_2 {
        width: 49%;
        margin: 0px 0px 20px 0px;
        box-sizing: border-box;
        margin-bottom: 20px;
        .normal_3 {
          width: 100%;
          box-sizing: border-box;
          height: 350px;
          .custom_1 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
      .card_3 {
        width: 49%;
        margin: 0px 0px 20px 0px;
        box-sizing: border-box;
        margin-bottom: 20px;
        .normal_4 {
          width: 100%;
          box-sizing: border-box;
          height: 350px;
          .custom_2 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
      .card_4 {
        width: 49%;
        margin: 0px 0px 20px 0px;
        box-sizing: border-box;
        margin-bottom: 20px;
        .normal_5 {
          width: 100%;
          box-sizing: border-box;
          height: 350px;
          .custom_3 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
      .card_5 {
        width: 49%;
        margin: 0px 0px 20px 0px;
        box-sizing: border-box;
        margin-bottom: 20px;
        .normal_6 {
          width: 100%;
          box-sizing: border-box;
          height: 350px;
          .custom_4 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
    }
    .card_6 {
      width: 100%;
      box-sizing: border-box;
      .card_list_1 {
        width: 100%;
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        position: relative;
        .normal_7 {
          width: 100%;
          padding: 15px;
          box-sizing: border-box;
          .flex_10 {
            margin: 0px 0px 10px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: flex-start;
            .image_4 {
              margin-right: 10px;
              width: 30px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 30px;
            }
            .text_8 {
              font-size: 16px;
              box-sizing: border-box;
              color: #333333;
              font-weight: bold;
              display: flex;
            }
          }
          .normal_8 {
            margin: 0px 0px 10px 0px;
            box-sizing: border-box;
            margin-bottom: 10px;
            .text_9 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .flex_11 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: space-between;
            display: flex;
            .tag_1 {
              box-sizing: border-box;
              display: inline-flex;
            }
            .button_1 {
              padding: 6px 12px;
              padding-bottom: 6;
              padding-right: 12;
              box-sizing: border-box;
              padding-top: 6;
              padding-left: 12;
              margin-left: 0px;
            }
          }
        }
      }
    }
  }
}
</style>

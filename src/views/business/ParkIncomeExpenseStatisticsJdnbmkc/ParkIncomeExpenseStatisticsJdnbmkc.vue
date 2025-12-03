<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="园区收支情况"
        />
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            icon="Download"
            buttonText="导出报表"
          />
        </flex-component>
      </flex-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 时间维度 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 150px"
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
            style="width: 350px"
            :editable="true"
            v-model:value="modelOption.date_range_picker_1"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 收支类型 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 150px"
            :compReadonly="false"
            v-model="modelOption.select_2"
            :optionItem="select2OptionItemsList"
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
      <flex-component id="flex_3" ref="flex_3" class="flex_3">
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <image-component
            id="image_1"
            ref="image_1"
            class="image_1"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="总收入"
            />
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              text="¥ 3,856,420.00"
            />
            <flex-component id="flex_5" ref="flex_5" class="flex_5">
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="同比增长 12.5%"
              />
              <text-component
                id="text_5"
                ref="text_5"
                class="text_5"
                text="环比增长 3.2%"
              />
            </flex-component>
          </normal-component>
        </flex-component>
        <flex-component id="flex_6" ref="flex_6" class="flex_6">
          <image-component
            id="image_2"
            ref="image_2"
            class="image_2"
            fit=""
            src="8293837839532070.png"
          />
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <text-component
              id="text_6"
              ref="text_6"
              class="text_6"
              text="总支出"
            />
            <text-component
              id="text_7"
              ref="text_7"
              class="text_7"
              text="¥ 2,143,650.00"
            />
            <flex-component id="flex_7" ref="flex_7" class="flex_7">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="同比增长 8.3%"
              />
              <text-component
                id="text_9"
                ref="text_9"
                class="text_9"
                text="环比增长 2.1%"
              />
            </flex-component>
          </normal-component>
        </flex-component>
        <flex-component id="flex_8" ref="flex_8" class="flex_8">
          <image-component
            id="image_3"
            ref="image_3"
            class="image_3"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <text-component
              id="text_10"
              ref="text_10"
              class="text_10"
              text="净收益"
            />
            <text-component
              id="text_11"
              ref="text_11"
              class="text_11"
              text="¥ 1,712,770.00"
            />
            <flex-component id="flex_9" ref="flex_9" class="flex_9">
              <text-component
                id="text_12"
                ref="text_12"
                class="text_12"
                text="同比增长 18.7%"
              />
              <text-component
                id="text_13"
                ref="text_13"
                class="text_13"
                text="环比增长 4.5%"
              />
            </flex-component>
          </normal-component>
        </flex-component>
        <flex-component id="flex_10" ref="flex_10" class="flex_10">
          <image-component
            id="image_4"
            ref="image_4"
            class="image_4"
            fit=""
            src="8293837839532070.png"
          />
          <normal-component id="normal_5" ref="normal_5" class="normal_5">
            <text-component
              id="text_14"
              ref="text_14"
              class="text_14"
              text="收支比率"
            />
            <text-component
              id="text_15"
              ref="text_15"
              class="text_15"
              text="1.80 : 1"
            />
            <flex-component id="flex_11" ref="flex_11" class="flex_11">
              <text-component
                id="text_16"
                ref="text_16"
                class="text_16"
                text="同比提升 4.2%"
              />
              <text-component
                id="text_17"
                ref="text_17"
                class="text_17"
                text="环比提升 1.1%"
              />
            </flex-component>
          </normal-component>
        </flex-component>
      </flex-component>
      <flex-component id="flex_12" ref="flex_12" class="flex_12">
        <card-component
          id="card_1"
          class="card_1"
          shadow="always"
          title="收支趋势分析"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_6" ref="normal_6" class="normal_6">
            <custom-1 class="custom_1" />
          </normal-component>
        </card-component>
        <card-component
          id="card_2"
          class="card_2"
          shadow="always"
          title="收支构成分析"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_7" ref="normal_7" class="normal_7">
            <custom-2 class="custom_2" />
          </normal-component>
        </card-component>
      </flex-component>
      <card-component
        id="card_3"
        class="card_3"
        shadow="always"
        title="收支明细"
        headerColor="#000"
        :headerShow="true"
      >
        <!-- 高级表格 -->
        <div id="table_1" class="table_1 table-render-box">
          <el-table
            class="custom-table-default"
            highlight-current-row
            :data="table1List"
            :tooltip-options="{
              'popper-class': 'custom-table-tool-tips-default table-tool-tips',
            }"
            :style="{ '--lineHeight': '23px' }"
            @select="table1Select"
            @select-all="table1SelectAll"
            :stripe="true"
            :border="true"
            max-height="500"
          >
            <!-- 表格列 -->
            <el-table-column
              prop="id"
              label="ID"
              width=""
              minWidth="80"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="date"
              label="日期"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="type"
              label="类型"
              width=""
              minWidth="100"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
              <template #default="scope">
                <component
                  :is="$tableUtils.setTableColumnCompName('tagText')"
                  :style="$tableUtils.setConfigureComponentStyle('center')"
                  :configObject="table1CustomData.type.configData"
                  :filterArray="table1CustomData.type.filterData"
                  :columnValue="scope.row.type"
                />
              </template>
            </el-table-column>
            <el-table-column
              prop="category"
              label="类别"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
              <template #default="scope">
                <component
                  :is="$tableUtils.setTableColumnCompName('tagText')"
                  :style="$tableUtils.setConfigureComponentStyle('center')"
                  :configObject="table1CustomData.category.configData"
                  :filterArray="table1CustomData.category.filterData"
                  :columnValue="scope.row.category"
                />
              </template>
            </el-table-column>
            <el-table-column
              prop="amount"
              label="金额(元)"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="source"
              label="来源/用途"
              width=""
              minWidth="150"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="remark"
              label="备注"
              width=""
              minWidth="200"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <!-- 操作列 -->
            <el-table-column
              label="操作"
              type="operateButton"
              width="186"
              align="left"
            >
              <template #default="scope">
                <div class="operate-box operate-box-left">
                  <button-component
                    icon=""
                    type="primary"
                    :style="{ 'margin-left': '0px' }"
                    plain
                    compSize="default"
                    buttonText="查看"
                  />
                  <button-component
                    icon=""
                    type="success"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="编辑"
                  />
                </div>
              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            background
            :popper-class="$setPopperClass('default')"
            layout="total, sizes, prev, pager, next, jumper"
            class="custom-pagination-default"
            :total="table1Total"
            v-model:page-size="table1PageSize"
            :page-sizes="[10, 20, 50, 100]"
            v-model:current-page="table1PageNumber"
          >
          </el-pagination>
        </div>
      </card-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./ParkIncomeExpenseStatisticsJdnbmkc";
import mixinConfig from "./ParkIncomeExpenseStatisticsJdnbmkcConfig";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "ParkIncomeExpenseStatisticsJdnbmkc",
  components: {
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        select_2: "",
        select_1: "",
        date_range_picker_1: "",
      },
      table1List: [
        {
          date: "2023-01-05",
          amount: "125000.00",
          remark: "1月份租金收入",
          source: "A栋办公楼",
          type: "income",
          id: "uckRvX",
          category: "rent",
        },
        {
          date: "2023-01-10",
          amount: "45000.00",
          remark: "1月份物业服务费",
          source: "物业服务",
          type: "income",
          id: "grXBSm",
          category: "service",
        },
        {
          date: "2023-01-15",
          amount: "85000.00",
          remark: "1月份员工薪资",
          source: "人力资源部",
          type: "expense",
          id: "RlPkhF",
          category: "hr",
        },
        {
          date: "2023-01-20",
          amount: "32000.00",
          remark: "1月份水电费",
          source: "园区管理部",
          type: "expense",
          id: "qCOgbt",
          category: "utility",
        },
        {
          date: "2023-01-25",
          amount: "18500.00",
          remark: "1月份会议室租赁收入",
          source: "会议室租赁",
          type: "income",
          id: "unBIXr",
          category: "other_income",
        },
        {
          date: "2023-02-05",
          amount: "125000.00",
          remark: "2月份租金收入",
          source: "A栋办公楼",
          type: "income",
          id: "nUPCbz",
          category: "rent",
        },
        {
          date: "2023-02-10",
          amount: "45000.00",
          remark: "2月份物业服务费",
          source: "物业服务",
          type: "income",
          id: "sjKBIt",
          category: "service",
        },
        {
          date: "2023-02-15",
          amount: "28500.00",
          remark: "设备维护费用",
          source: "工程部",
          type: "expense",
          id: "dfhgrt",
          category: "maintenance",
        },
        {
          date: "2023-02-20",
          amount: "30500.00",
          remark: "2月份水电费",
          source: "园区管理部",
          type: "expense",
          id: "KWPxfg",
          category: "utility",
        },
        {
          date: "2023-02-25",
          amount: "12000.00",
          remark: "办公用品采购",
          source: "行政部",
          type: "expense",
          id: "QyIbTR",
          category: "other_expense",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 10,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        type: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "收入",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "income",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "支出",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "expense",
            },
          ],
        },
        category: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "租金",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "rent",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "服务费",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "service",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "其他收入",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "other_income",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "人力成本",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "hr",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "运维费用",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "maintenance",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "水电费用",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "utility",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "其他支出",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "other_expense",
            },
          ],
        },
      },
    };
  },
  created() {},
  watch: {},
  mounted() {},
  methods: {
    table1Select(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1SelectAll(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1Mounted() {},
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
        .button_1 {
          box-sizing: border-box;
          margin-left: 0px;
        }
      }
    }
    .search_1 {
      padding: 15px 15px 0px 0px;
      background-color: #fff;
      margin: 0px 0px 20px 0px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      .select_1 {
        box-sizing: border-box;
      }
      :deep(.date_range_picker_1) {
        box-sizing: border-box;
      }
      .select_2 {
        box-sizing: border-box;
      }
    }
    .flex_3 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: space-between;
      .flex_4 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_1 {
          margin-right: 15px;
          width: 48px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 48px;
        }
        .normal_2 {
          flex: 1;
          box-sizing: border-box;
          .text_2 {
            margin: 0px 0px 8px 0px;
            color: #606266;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_3 {
            margin: 0px 0px 8px 0px;
            color: #67c23a;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            margin-bottom: 8px;
            font-weight: bold;
          }
          .flex_5 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .text_4 {
              font-size: 12px;
              box-sizing: border-box;
              color: #67c23a;
              display: flex;
            }
            .text_5 {
              margin: 0px 0px 0px 15px;
              color: #909399;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-left: 15px;
            }
          }
        }
      }
      .flex_6 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #fff8f8, #ffecec);
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_2 {
          margin-right: 15px;
          width: 48px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 48px;
        }
        .normal_3 {
          flex: 1;
          box-sizing: border-box;
          .text_6 {
            margin: 0px 0px 8px 0px;
            color: #606266;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_7 {
            margin: 0px 0px 8px 0px;
            color: #f56c6c;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            margin-bottom: 8px;
            font-weight: bold;
          }
          .flex_7 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .text_8 {
              font-size: 12px;
              box-sizing: border-box;
              color: #f56c6c;
              display: flex;
            }
            .text_9 {
              margin: 0px 0px 0px 15px;
              color: #909399;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-left: 15px;
            }
          }
        }
      }
      .flex_8 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_3 {
          margin-right: 15px;
          width: 48px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 48px;
        }
        .normal_4 {
          flex: 1;
          box-sizing: border-box;
          .text_10 {
            margin: 0px 0px 8px 0px;
            color: #606266;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_11 {
            margin: 0px 0px 8px 0px;
            color: #6366f1;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            margin-bottom: 8px;
            font-weight: bold;
          }
          .flex_9 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .text_12 {
              font-size: 12px;
              box-sizing: border-box;
              color: #6366f1;
              display: flex;
            }
            .text_13 {
              margin: 0px 0px 0px 15px;
              color: #909399;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-left: 15px;
            }
          }
        }
      }
      .flex_10 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_4 {
          margin-right: 15px;
          width: 48px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 48px;
        }
        .normal_5 {
          flex: 1;
          box-sizing: border-box;
          .text_14 {
            margin: 0px 0px 8px 0px;
            color: #606266;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_15 {
            margin: 0px 0px 8px 0px;
            color: #409eff;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            margin-bottom: 8px;
            font-weight: bold;
          }
          .flex_11 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .text_16 {
              font-size: 12px;
              box-sizing: border-box;
              color: #409eff;
              display: flex;
            }
            .text_17 {
              margin: 0px 0px 0px 15px;
              color: #909399;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-left: 15px;
            }
          }
        }
      }
    }
    .flex_12 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .card_1 {
        box-sizing: border-box;
        flex: 3;
        height: 400px;
        .normal_6 {
          box-sizing: border-box;
          height: 100%;
          .custom_1 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
      .card_2 {
        box-sizing: border-box;
        flex: 2;
        height: 400px;
        .normal_7 {
          box-sizing: border-box;
          height: 100%;
          .custom_2 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
    }
    .card_3 {
      box-sizing: border-box;
      .table_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
      }
    }
  }
}
</style>

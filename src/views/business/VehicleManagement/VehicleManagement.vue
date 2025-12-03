<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="车辆通行管理"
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
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="登记车辆总数"
            />
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              text="328"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <image-component
            id="image_2"
            ref="image_2"
            class="image_2"
            fit=""
            src="8293837839532070.png"
          />
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text="今日进出车次"
            />
            <text-component
              id="text_5"
              ref="text_5"
              class="text_5"
              text="156"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <image-component
            id="image_3"
            ref="image_3"
            class="image_3"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <text-component
              id="text_6"
              ref="text_6"
              class="text_6"
              text="异常通行记录"
            />
            <text-component id="text_7" ref="text_7" class="text_7" text="12" />
          </normal-component>
        </flex-component>
        <flex-component id="flex_6" ref="flex_6" class="flex_6">
          <image-component
            id="image_4"
            ref="image_4"
            class="image_4"
            fit=""
            src="8293837839532070.png"
          />
          <normal-component id="normal_5" ref="normal_5" class="normal_5">
            <text-component
              id="text_8"
              ref="text_8"
              class="text_8"
              text="车位使用率"
            />
            <text-component
              id="text_9"
              ref="text_9"
              class="text_9"
              text="78%"
            />
          </normal-component>
        </flex-component>
      </flex-component>
      <card-component
        id="card_1"
        class="card_1"
        shadow="always"
        title="车位使用情况"
        headerColor="#000"
        :headerShow="true"
      >
        <flex-component id="flex_7" ref="flex_7" class="flex_7">
          <map-component
            id="map_1"
            class="map_1"
            ref="map_1"
            :mapAttribute="map1Mapattribute"
            :baseLayer="map1BaseLayer"
          />
        </flex-component>
        <template #operateButtonBox>
          <button-component
            plain
            type="primary"
            icon=""
            compSize="default"
            buttonText="刷新数据"
          />
        </template>
      </card-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 车牌号 </span>
          <input-component
            ref="input_1"
            id="input_1"
            class="input_1"
            placeholder="请输入车牌号"
            style="width: 250px"
            v-model="modelOption.input_1"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 车辆类型 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 250px"
            placeholder="请选择车辆类型"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 进出时间 </span>
          <date-range-picker-component
            ref="date_range_picker_1"
            id="date_range_picker_1"
            class="date_range_picker_1"
            style="width: 250px"
            :editable="true"
            v-model:value="modelOption.date_range_picker_1"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 通行状态 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 250px"
            placeholder="请选择通行状态"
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
          max-height="400"
        >
          <!-- 表格列 -->
          <el-table-column
            prop="plateNumber"
            label="车牌号"
            width=""
            minWidth="120"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="vehicleType"
            label="车辆类型"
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
                :configObject="table1CustomData.vehicleType.configData"
                :filterArray="table1CustomData.vehicleType.filterData"
                :columnValue="scope.row.vehicleType"
              />
            </template>
          </el-table-column>
          <el-table-column
            prop="department"
            label="所属部门/人员"
            width=""
            minWidth="150"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="entryTime"
            label="进入时间"
            width=""
            minWidth="180"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="exitTime"
            label="离开时间"
            width=""
            minWidth="180"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="duration"
            label="停留时长"
            width=""
            minWidth="120"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="status"
            label="通行状态"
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
                :configObject="table1CustomData.status.configData"
                :filterArray="table1CustomData.status.filterData"
                :columnValue="scope.row.status"
              />
            </template>
          </el-table-column>
          <!-- 操作列 -->
          <el-table-column
            label="操作"
            type="operateButton"
            width="258"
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
                  buttonText="查看详情"
                />
                <button-component
                  icon=""
                  type="warning"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="处理异常"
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
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="车辆登记"
        v-model:dialogVisible="dialog1Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_1"
          class="form_1 form-render-box"
          ref="form_1"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="input_2"
              id="input_2"
              class="input_2"
              label-width="140px"
              label="车牌号"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入车牌号',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入车牌号"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="车辆类型"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择车辆类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择车辆类型"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="所属部门/人员"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入所属部门/人员',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入所属部门/人员"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="联系方式"
              prop="input_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入联系方式',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入联系方式"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_range_picker_2"
              id="date_range_picker_2"
              class="date_range_picker_2"
              label-width="140px"
              label="有效期限"
              prop="date_range_picker_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择有效期限',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-range-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :editable="true"
                  v-model:value="modelOption.date_range_picker_2"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="700px"
        title="通行详情"
        cancelButtonText="关闭"
        confirmButtonText="打印记录"
        v-model:dialogVisible="dialog2Flag"
      >
        <flex-component id="flex_10" ref="flex_10" class="flex_10">
          <normal-component id="normal_10" ref="normal_10" class="normal_10">
            <image-component
              id="image_5"
              ref="image_5"
              class="image_5"
              fit=""
              src="8305631744229411.png"
            />
            <text-component
              id="text_13"
              ref="text_13"
              class="text_13"
              text="车辆照片"
            />
          </normal-component>
          <normal-component id="normal_11" ref="normal_11" class="normal_11">
            <descriptions-component
              id="descriptions_1"
              class="descriptions_1"
              title="车辆信息"
              :column="1"
              :descriptionsItem="descriptions1DescriptionsItem"
              :descriptionsData="descriptions1DescriptionsData"
            />
            <descriptions-component
              id="descriptions_2"
              class="descriptions_2"
              title="通行记录"
              :column="1"
              :descriptionsItem="descriptions2DescriptionsItem"
              :descriptionsData="descriptions2DescriptionsData"
            />
          </normal-component>
        </flex-component>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="600px"
        title="异常处理"
        v-model:dialogVisible="dialog3Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_2"
          class="form_2 form-render-box"
          ref="form_2"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="input_5"
              id="input_5"
              class="input_5"
              label-width="140px"
              label="车牌号"
              prop="input_5"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder=""
                  :compDisabled="true"
                  v-model="modelOption.input_5"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="异常类型"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择异常类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择异常类型"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_5"
              id="select_5"
              class="select_5"
              label-width="140px"
              label="处理方式"
              prop="select_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择处理方式',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择处理方式"
                  :compReadonly="false"
                  v-model="modelOption.select_5"
                  :optionItem="select5OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="140px"
              label="处理说明"
              prop="textarea_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入处理说明"
                  rows="4"
                  v-model="modelOption.textarea_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./VehicleManagement";
import mixinConfig from "./VehicleManagementConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "VehicleManagement",
  components: {},
  data() {
    return {
      modelOption: {
        input_5: "",
        date_range_picker_2: "",
        select_2: "",
        select_1: "",
        textarea_1: "",
        date_range_picker_1: "",
        select_4: "",
        select_3: "",
        select_5: "",
        input_1: "",
        input_2: "",
        input_3: "",
        input_4: "",
      },
      dialog3Flag: false,
      dialog2Flag: false,
      descriptions2DescriptionsData: {
        LiKaiShiJian2: "2023-06-15 18:45:10",
        JinRuShiJian1: "2023-06-15 08:30:25",
        TongXingZhuangTai4: "正常",
        TingLiuShiZhang3: "10小时14分钟",
      },
      descriptions1DescriptionsData: {
        CheLiangLeiXing2: "固定车辆",
        ChePaiHao1: "京A12345",
        SuoShuBuMenRenYuan3: "行政部/张三",
        LianXiFangShi4: "13800138000",
      },
      dialog1Flag: false,
      table1List: [
        {
          plateNumber: "京A12345",
          duration: "10小时14分钟",
          entryTime: "2023-06-15 08:30:25",
          exitTime: "2023-06-15 18:45:10",
          id: "buxYrN",
          department: "行政部/张三",
          vehicleType: "fixed",
          status: "normal",
        },
        {
          plateNumber: "京B98765",
          duration: "2小时5分钟",
          entryTime: "2023-06-15 09:15:30",
          exitTime: "2023-06-15 11:20:45",
          id: "HnewGu",
          department: "市场部/访客",
          vehicleType: "visitor",
          status: "normal",
        },
        {
          plateNumber: "京C56789",
          duration: "未离场",
          entryTime: "2023-06-15 10:05:12",
          exitTime: "",
          id: "CaHUVS",
          department: "工程部/李四",
          vehicleType: "temporary",
          status: "notLeft",
        },
        {
          plateNumber: "京D34567",
          duration: "11小时30分钟",
          entryTime: "2023-06-15 08:00:00",
          exitTime: "2023-06-15 19:30:22",
          id: "sSoxaf",
          department: "总经理办公室",
          vehicleType: "official",
          status: "normal",
        },
        {
          plateNumber: "冀A87654",
          duration: "15分钟",
          entryTime: "2023-06-15 14:25:36",
          exitTime: "2023-06-15 14:40:18",
          id: "zhOKve",
          department: "未登记",
          vehicleType: "visitor",
          status: "abnormal",
        },
        {
          plateNumber: "京E23456",
          duration: "12小时15分钟",
          entryTime: "2023-06-15 07:55:42",
          exitTime: "2023-06-15 20:10:33",
          id: "qlvmPG",
          department: "财务部/王五",
          vehicleType: "fixed",
          status: "abnormal",
        },
        {
          plateNumber: "京F45678",
          duration: "8小时15分钟",
          entryTime: "2023-06-15 09:30:15",
          exitTime: "2023-06-15 17:45:20",
          id: "HyecOZ",
          department: "人力资源部/赵六",
          vehicleType: "temporary",
          status: "normal",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 7,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        vehicleType: {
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
              tagName: "固定车辆",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "fixed",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "临时车辆",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "temporary",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "访客车辆",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "visitor",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "公务车辆",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "official",
            },
          ],
        },
        status: {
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
              tagName: "正常",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "normal",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "异常",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "abnormal",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "未离场",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "notLeft",
            },
          ],
        },
      },
      map1BaseLayer: {
        terrainNoteUrl:
          "http://t1.tianditu.gov.cn/cta_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseLayerName: "vec",
        terrainBaseUrl:
          "http://t1.tianditu.gov.cn/ter_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorNoteLayerName: "cva",
        imageBaseLayerName: "img",
        imageNoteUrl:
          "http://t1.tianditu.gov.cn/cia_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseUrl:
          "http://t1.tianditu.gov.cn/vec_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        imageNoteLayerName: "cia",
        terrainNoteLayerName: "cta",
        imageBaseUrl:
          "http://t1.tianditu.gov.cn/img_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        terrainBaseLayerName: "ter",
        vectorNoteUrl:
          "http://t1.tianditu.gov.cn/cva_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
      },
      map1Mapattribute: {
        mapToggleAttr: {
          bottom: 5,
          show: true,
          right: 1,
        },
        defaultZoom: 10,
        maxZoom: 22,
        baseLayerSource: "mapWorld",
        toolBarAttr: {
          area: true,
          length: true,
          draw: true,
          right: 1,
          fullscreen: true,
          top: 5,
          position: true,
        },
        zoomAttr: {
          show: true,
          right: 1,
          top: 60,
        },
        minZoom: 2,
        suffix: "",
        showBaseLayer: true,
        staticImgUrl: "",
        scaleAttr: {
          bottom: 3,
          show: true,
          left: 35,
        },
        baseLayerToken: "03dd8495c94ffa92a3f1ffe4ed647be8",
        defaultCenterPoint: "114.300894,30.594360",
        coordinateAttr: {
          bottom: 5,
          show: true,
          left: 0,
        },
        projection: "EPSG:4490",
      },
    };
  },
  created() {},
  watch: {
    dialog1Flag(val) {
      if (!val) {
        this.$refs.form_1.resetFields();
      }
    },
    dialog3Flag(val) {
      if (!val) {
        this.$refs.form_2.resetFields();
      }
    },
  },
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
    }
    .flex_2 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .flex_3 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_1 {
          width: 40px;
          box-sizing: border-box;
          height: 40px;
        }
        .normal_2 {
          margin: 0px 0px 0px 15px;
          box-sizing: border-box;
          margin-left: 15px;
          .text_2 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: block;
          }
          .text_3 {
            margin: 5px 0px 0px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            font-weight: bold;
            margin-top: 5px;
          }
        }
      }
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
        .image_2 {
          width: 40px;
          box-sizing: border-box;
          height: 40px;
        }
        .normal_3 {
          margin: 0px 0px 0px 15px;
          box-sizing: border-box;
          margin-left: 15px;
          .text_4 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: block;
          }
          .text_5 {
            margin: 5px 0px 0px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            font-weight: bold;
            margin-top: 5px;
          }
        }
      }
      .flex_5 {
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
          width: 40px;
          box-sizing: border-box;
          height: 40px;
        }
        .normal_4 {
          margin: 0px 0px 0px 15px;
          box-sizing: border-box;
          margin-left: 15px;
          .text_6 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: block;
          }
          .text_7 {
            margin: 5px 0px 0px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            font-weight: bold;
            margin-top: 5px;
          }
        }
      }
      .flex_6 {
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
          width: 40px;
          box-sizing: border-box;
          height: 40px;
        }
        .normal_5 {
          margin: 0px 0px 0px 15px;
          box-sizing: border-box;
          margin-left: 15px;
          .text_8 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: block;
          }
          .text_9 {
            margin: 5px 0px 0px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            font-weight: bold;
            margin-top: 5px;
          }
        }
      }
    }
    .card_1 {
      margin: 0px 0px 20px 0px;
      overflow-x: hidden;
      overflow-y: hidden;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      height: 450px;
      .flex_7 {
        flex-wrap: nowrap;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        justify-content: space-between;
        height: 100%;
        .map_1 {
          overflow-x: hidden;
          overflow-y: hidden;
          width: 100%;
          box-sizing: border-box;
          position: relative;
          height: 100%;
        }
      }
    }
    .search_1 {
      width: 100%;
      padding: 15px 15px 0px 0px;
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      .input_1 {
        box-sizing: border-box;
      }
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
    .table_1 {
      width: 100%;
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
  }
}
.dialog_1 {
  width: 600px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .input_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_range_picker_2 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 700px;
  box-sizing: border-box;
  .flex_10 {
    width: 100%;
    box-sizing: border-box;
    flex-wrap: nowrap;
    justify-content: flex-start;
    display: flex;
    .normal_10 {
      width: 40%;
      padding: 0px 20px 0px 0px;
      box-sizing: border-box;
      padding-right: 20px;
      .image_5 {
        width: 100%;
        box-sizing: border-box;
        height: 200px;
      }
      .text_13 {
        margin: 10px 0px 0px 0px;
        color: #333333;
        text-align: center;
        display: block;
        box-sizing: border-box;
        font-size: 14px;
        margin-top: 10px;
      }
    }
    .normal_11 {
      width: 60%;
      box-sizing: border-box;
      .descriptions_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
      }
      .descriptions_2 {
        padding: 0px 0px 0px 0px;
        margin: 20px 0px 0px 0px;
        box-sizing: border-box;
        margin-top: 20px;
      }
    }
  }
}
.dialog_3 {
  width: 600px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .input_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
</style>

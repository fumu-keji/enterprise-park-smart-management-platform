<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="安防告警监控"
        />
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            buttonText="告警分布图"
          />
        </flex-component>
      </flex-component>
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
              text="告警总数"
            />
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              text="256"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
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
              text="未处理告警"
            />
            <text-component id="text_5" ref="text_5" class="text_5" text="42" />
          </normal-component>
        </flex-component>
        <flex-component id="flex_6" ref="flex_6" class="flex_6">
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
              text="已处理告警"
            />
            <text-component
              id="text_7"
              ref="text_7"
              class="text_7"
              text="214"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_7" ref="flex_7" class="flex_7">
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
              text="平均处理时长"
            />
            <text-component
              id="text_9"
              ref="text_9"
              class="text_9"
              text="32分钟"
            />
          </normal-component>
        </flex-component>
      </flex-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 告警类型 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 250px"
            placeholder="请选择告警类型"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 发生时间 </span>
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
          <span class="search-label" style="width: 75px"> 告警级别 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 250px"
            placeholder="请选择告警级别"
            :compReadonly="false"
            v-model="modelOption.select_2"
            :optionItem="select2OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 处理状态 </span>
          <select-component
            ref="select_3"
            id="select_3"
            class="select_3"
            style="width: 250px"
            placeholder="请选择处理状态"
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
            label="告警ID"
            width=""
            minWidth="80"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="type"
            label="告警类型"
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
                :configObject="table1CustomData.type.configData"
                :filterArray="table1CustomData.type.filterData"
                :columnValue="scope.row.type"
              />
            </template>
          </el-table-column>
          <el-table-column
            prop="location"
            label="发生位置"
            width=""
            minWidth="150"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="level"
            label="告警级别"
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
                :configObject="table1CustomData.level.configData"
                :filterArray="table1CustomData.level.filterData"
                :columnValue="scope.row.level"
              />
            </template>
          </el-table-column>
          <el-table-column
            prop="time"
            label="发生时间"
            width=""
            minWidth="180"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="status"
            label="处理状态"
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
                :configObject="table1CustomData.status.configData"
                :filterArray="table1CustomData.status.filterData"
                :columnValue="scope.row.status"
              />
            </template>
          </el-table-column>
          <el-table-column
            prop="handler"
            label="处理人员"
            width=""
            minWidth="120"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <!-- 操作列 -->
          <el-table-column
            label="操作"
            type="operateButton"
            width="344"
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
                  type="success"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="确认告警"
                />
                <button-component
                  icon=""
                  type="warning"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="处理"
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
        width="800px"
        title="告警详情"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog1Flag"
      >
        <descriptions-component
          id="descriptions_1"
          class="descriptions_1"
          title="基本信息"
          :descriptionsItem="descriptions1DescriptionsItem"
          :descriptionsData="descriptions1DescriptionsData"
        />
        <normal-component id="normal_6" ref="normal_6" class="normal_6">
          <text-component
            id="text_10"
            ref="text_10"
            class="text_10"
            text="告警现场"
          />
          <flex-component id="flex_8" ref="flex_8" class="flex_8">
            <image-component
              id="image_5"
              ref="image_5"
              class="image_5"
              fit="cover"
              src="8305631744229411.png"
            />
            <normal-component id="normal_7" ref="normal_7" class="normal_7">
              <text-component
                id="text_11"
                ref="text_11"
                class="text_11"
                text="处理记录"
              />
              <normal-component id="normal_8" ref="normal_8" class="normal_8">
                <normal-component id="normal_9" ref="normal_9" class="normal_9">
                  <flex-component id="flex_9" ref="flex_9" class="flex_9">
                    <text-component
                      id="text_12"
                      ref="text_12"
                      class="text_12"
                      text="李安保"
                    />
                    <text-component
                      id="text_13"
                      ref="text_13"
                      class="text_13"
                      text="2023-06-15 14:35:12"
                    />
                  </flex-component>
                  <text-component
                    id="text_14"
                    ref="text_14"
                    class="text_14"
                    text="已确认告警，安排人员前往现场处理"
                  />
                </normal-component>
                <normal-component
                  id="normal_10"
                  ref="normal_10"
                  class="normal_10"
                >
                  <flex-component id="flex_10" ref="flex_10" class="flex_10">
                    <text-component
                      id="text_15"
                      ref="text_15"
                      class="text_15"
                      text="王巡逻"
                    />
                    <text-component
                      id="text_16"
                      ref="text_16"
                      class="text_16"
                      text="2023-06-15 14:42:30"
                    />
                  </flex-component>
                  <text-component
                    id="text_17"
                    ref="text_17"
                    class="text_17"
                    text="到达现场，发现是施工人员未佩戴工牌，已进行登记"
                  />
                </normal-component>
              </normal-component>
            </normal-component>
          </flex-component>
        </normal-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="600px"
        title="告警处理"
        v-model:dialogVisible="dialog2Flag"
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
              ref="input_1"
              id="input_1"
              class="input_1"
              label-width="140px"
              label="告警ID"
              prop="input_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder=""
                  :compDisabled="true"
                  v-model="modelOption.input_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="处理方式"
              prop="select_4"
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
              label="处理人员"
              prop="select_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择处理人员',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择处理人员"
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
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入处理说明',
                  required: true,
                },
              ]"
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
            <web-form-item-component
              ref="file_upload_1"
              id="file_upload_1"
              class="file_upload_1"
              label-width="140px"
              label="现场照片"
              prop="file_upload_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <file-list-upload-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="600px"
        title="告警结案"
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
              ref="input_2"
              id="input_2"
              class="input_2"
              label-width="140px"
              label="告警ID"
              prop="input_2"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder=""
                  :compDisabled="true"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_6"
              id="select_6"
              class="select_6"
              label-width="140px"
              label="处理结果"
              prop="select_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择处理结果',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择处理结果"
                  :compReadonly="false"
                  v-model="modelOption.select_6"
                  :optionItem="select6OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_2"
              id="textarea_2"
              class="textarea_2"
              label-width="140px"
              label="结案说明"
              prop="textarea_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入结案说明',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入结案说明"
                  rows="4"
                  v-model="modelOption.textarea_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_3"
              id="textarea_3"
              class="textarea_3"
              label-width="140px"
              label="防范措施"
              prop="textarea_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入防范措施',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入防范措施"
                  rows="4"
                  v-model="modelOption.textarea_3"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_4"
        class="dialog_4"
        width="900px"
        title="园区告警分布热点图"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog4Flag"
      >
        <map-component
          id="map_1"
          class="map_1"
          ref="map_1"
          :mapAttribute="map1Mapattribute"
          :baseLayer="map1BaseLayer"
        />
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./SecurityAlarmMonitoring";
import mixinConfig from "./SecurityAlarmMonitoringConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "SecurityAlarmMonitoring",
  components: {},
  data() {
    return {
      modelOption: {
        select_2: "",
        select_1: "",
        textarea_3: "",
        textarea_1: "",
        textarea_2: "",
        date_range_picker_1: "",
        file_upload_1: "[]",
        select_4: "",
        select_3: "",
        select_6: "",
        select_5: "",
        input_1: "",
        input_2: "",
      },
      dialog4Flag: false,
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
      dialog3Flag: false,
      dialog2Flag: false,
      dialog1Flag: false,
      descriptions1DescriptionsData: {
        FaShengWeiZhi4: "东门监控区域",
        GaoJingMiaoShu6:
          " 监控系统检测到东门区域有未授权人员尝试翻越围墙进入园区，触发入侵告警。 ",
        GaoJingJiBie3: "一级(紧急)",
        GaoJingID1: "AL20230615001",
        GaoJingLeiXing2: "入侵告警",
        FaShengShiJian5: "2023-06-15 14:30:25",
      },
      table1List: [
        {
          handler: "李安保",
          level: "1",
          type: "intrusion",
          location: "东门监控区域",
          id: "gjVirF",
          time: "2023-06-15 14:30:25",
          status: "processing",
        },
        {
          handler: "张队长",
          level: "1",
          type: "fire",
          location: "3号仓库",
          id: "JpiLEK",
          time: "2023-06-15 15:42:18",
          status: "closed",
        },
        {
          handler: "王巡逻",
          level: "2",
          type: "abnormal",
          location: "西区停车场",
          id: "QjAmFq",
          time: "2023-06-14 09:15:33",
          status: "processed",
        },
        {
          handler: "-",
          level: "3",
          type: "fault",
          location: "北区监控设备",
          id: "dzLehE",
          time: "2023-06-14 11:27:45",
          status: "pending",
        },
        {
          handler: "李安保",
          level: "2",
          type: "perimeter",
          location: "南围墙",
          id: "fHmtMu",
          time: "2023-06-13 23:05:12",
          status: "ignored",
        },
        {
          handler: "张队长",
          level: "2",
          type: "intrusion",
          location: "主楼后门",
          id: "glhaVz",
          time: "2023-06-13 22:18:40",
          status: "closed",
        },
        {
          handler: "王巡逻",
          level: "3",
          type: "abnormal",
          location: "员工宿舍区",
          id: "ZVMhHb",
          time: "2023-06-12 20:33:27",
          status: "closed",
        },
        {
          handler: "技术部李工",
          level: "4",
          type: "fault",
          location: "东区摄像头",
          id: "IOsSrz",
          time: "2023-06-12 16:45:09",
          status: "processed",
        },
        {
          handler: "张队长",
          level: "2",
          type: "fire",
          location: "食堂",
          id: "BAiUwN",
          time: "2023-06-11 12:10:55",
          status: "closed",
        },
        {
          handler: "夜班王巡逻",
          level: "3",
          type: "perimeter",
          location: "东围墙",
          id: "iVoZlG",
          time: "2023-06-11 03:22:18",
          status: "closed",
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
        level: {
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
              tagName: "一级(紧急)",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "1",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "二级(重要)",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "2",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "三级(次要)",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "3",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "四级(提示)",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "4",
            },
          ],
        },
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
              tagName: "入侵告警",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "intrusion",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "火灾告警",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "fire",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "异常行为",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "abnormal",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "设备故障",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "fault",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "周界告警",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "perimeter",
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
              tagName: "待确认",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "pending",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "处理中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "processing",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已处理",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "processed",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已结案",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "closed",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已忽略",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "",
              text: "",
              value: "ignored",
            },
          ],
        },
      },
    };
  },
  created() {},
  watch: {
    dialog2Flag(val) {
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
    .flex_3 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .flex_4 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        display: flex;
        width: 25%;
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
      .flex_5 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        display: flex;
        width: 25%;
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
      .flex_6 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        display: flex;
        width: 25%;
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
      .flex_7 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        display: flex;
        width: 25%;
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
    .search_1 {
      padding: 15px 15px 0px 0px;
      background-color: #fff;
      margin: 0px 0px 20px 0px;
      border-radius: 8px;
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
      .select_3 {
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
  width: 800px;
  box-sizing: border-box;
  .descriptions_1 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
  .normal_6 {
    margin: 20px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 20px;
    .text_10 {
      font-size: 16px;
      box-sizing: border-box;
      color: #333333;
      font-weight: bold;
      display: flex;
    }
    .flex_8 {
      margin: 10px 0px 0px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 10px;
      box-sizing: border-box;
      justify-content: flex-start;
      margin-top: 10px;
      .image_5 {
        width: 380px;
        box-sizing: border-box;
        border-radius: 4px;
        height: 240px;
      }
      .normal_7 {
        flex: 1;
        box-sizing: border-box;
        .text_11 {
          margin: 0px 0px 10px 0px;
          color: #333333;
          display: block;
          box-sizing: border-box;
          font-size: 14px;
          margin-bottom: 10px;
          font-weight: bold;
        }
        .normal_8 {
          border: 1px solid #ebeef5;
          padding: 10px;
          overflow-y: auto;
          border-radius: 4px;
          box-sizing: border-box;
          height: 200px;
          .normal_9 {
            margin: 0px 0px 10px 0px;
            box-sizing: border-box;
            margin-bottom: 10px;
            .flex_9 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .text_12 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .text_13 {
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
            }
            .text_14 {
              margin: 5px 0px 0px 0px;
              color: #333333;
              display: block;
              font-size: 14px;
              box-sizing: border-box;
              margin-top: 5px;
            }
          }
          .normal_10 {
            margin: 0px 0px 10px 0px;
            box-sizing: border-box;
            margin-bottom: 10px;
            .flex_10 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .text_15 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .text_16 {
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
            }
            .text_17 {
              margin: 5px 0px 0px 0px;
              color: #333333;
              display: block;
              font-size: 14px;
              box-sizing: border-box;
              margin-top: 5px;
            }
          }
        }
      }
    }
  }
}
.dialog_2 {
  width: 600px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .input_1 {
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
    .file_upload_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_3 {
  width: 600px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .input_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_6 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_3 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_4 {
  width: 900px;
  box-sizing: border-box;
  .map_1 {
    width: 100%;
    box-sizing: border-box;
    position: relative;
    height: 500px;
  }
}
</style>

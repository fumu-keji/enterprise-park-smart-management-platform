<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="访客预约管理"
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
              text="待审批"
            />
            <text-component id="text_3" ref="text_3" class="text_3" text="12" />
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
              text="已通过"
            />
            <text-component id="text_5" ref="text_5" class="text_5" text="45" />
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
              text="已拒绝"
            />
            <text-component id="text_7" ref="text_7" class="text_7" text="8" />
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
              text="今日到访"
            />
            <text-component id="text_9" ref="text_9" class="text_9" text="15" />
          </normal-component>
        </flex-component>
      </flex-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 访客姓名 </span>
          <input-component
            ref="input_1"
            id="input_1"
            class="input_1"
            placeholder="请输入访客姓名"
            style="width: 250px"
            v-model="modelOption.input_1"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 被访部门 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 250px"
            placeholder="请选择被访部门"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 预约时间 </span>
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
          <span class="search-label" style="width: 75px"> 审批状态 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 250px"
            placeholder="请选择审批状态"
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
          max-height="500"
        >
          <!-- 表格列 -->
          <el-table-column
            prop="visitorName"
            label="访客姓名"
            width=""
            minWidth="100"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="phone"
            label="联系方式"
            width=""
            minWidth="120"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="hostName"
            label="被访人"
            width=""
            minWidth="100"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="department"
            label="被访部门"
            width=""
            minWidth="120"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="appointmentTime"
            label="预约时段"
            width=""
            minWidth="180"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="status"
            label="审批状态"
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
            width="516"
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
                  buttonText="审批"
                />
                <button-component
                  icon=""
                  type="success"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="确认到访"
                />
                <button-component
                  icon=""
                  type="info"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="确认离开"
                />
                <button-component
                  icon=""
                  type="warning"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="详情"
                />
                <button-component
                  icon=""
                  type="danger"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="删除"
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
        title="新增访客预约"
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
              label="访客姓名"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入访客姓名',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入访客姓名"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="联系方式"
              prop="input_3"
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
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="身份证号"
              prop="input_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入身份证号',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入身份证号"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="被访部门"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择被访部门',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择被访部门"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="被访人"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择被访人',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择被访人"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_time_range_picker_1"
              id="date_time_range_picker_1"
              class="date_time_range_picker_1"
              label-width="140px"
              label="预约时间"
              prop="date_time_range_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择预约时间',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-time-range-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :editable="true"
                  v-model:value="modelOption.date_time_range_picker_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="140px"
              label="来访事由"
              prop="textarea_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入来访事由',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入来访事由"
                  v-model="modelOption.textarea_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="600px"
        title="访客预约审批"
        v-model:dialogVisible="dialog2Flag"
      >
        <descriptions-component
          id="descriptions_1"
          class="descriptions_1"
          title="预约信息"
          :column="1"
          :descriptionsItem="descriptions1DescriptionsItem"
          :descriptionsData="descriptions1DescriptionsData"
        />
        <normal-component id="normal_6" ref="normal_6" class="normal_6">
          <!-- 表单组件 -->
          <web-form-component
            id="form_2"
            class="form_2 form-render-box"
            ref="form_2"
            :modelOption="modelOption"
          >
            <template v-slot="{ formDisabled, formReadonly }">
              <web-form-item-component
                ref="radio_1"
                id="radio_1"
                class="radio_1"
                label-width="140px"
                label="审批结果"
                prop="radio_1"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请选择审批结果',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <radio-component
                    style="width: 100%"
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    v-model="modelOption.radio_1"
                    :optionItem="radio1OptionItemsList"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="textarea_2"
                id="textarea_2"
                class="textarea_2"
                label-width="140px"
                label="审批备注"
                prop="textarea_2"
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <textarea-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入审批备注"
                    v-model="modelOption.textarea_2"
                  />
                </template>
              </web-form-item-component>
            </template>
          </web-form-component>
        </normal-component>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="700px"
        title="访客预约详情"
        :cancelButtonVisible="false"
        :confirmButtonVisible="false"
        v-model:dialogVisible="dialog3Flag"
      >
        <descriptions-component
          id="descriptions_2"
          class="descriptions_2"
          title="基本信息"
          :column="2"
          :descriptionsItem="descriptions2DescriptionsItem"
          :descriptionsData="descriptions2DescriptionsData"
        />
        <descriptions-component
          id="descriptions_3"
          class="descriptions_3"
          title="审批信息"
          :column="2"
          :descriptionsItem="descriptions3DescriptionsItem"
          :descriptionsData="descriptions3DescriptionsData"
        />
        <descriptions-component
          id="descriptions_4"
          class="descriptions_4"
          title="到访信息"
          :column="2"
          :descriptionsItem="descriptions4DescriptionsItem"
          :descriptionsData="descriptions4DescriptionsData"
        />
      </dialog-component>
      <dialog-component
        id="dialog_4"
        class="dialog_4"
        width="500px"
        title="更新访客状态"
        v-model:dialogVisible="dialog4Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_3"
          class="form_3 form-render-box"
          ref="form_3"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="date_time_picker_1"
              id="date_time_picker_1"
              class="date_time_picker_1"
              label-width="140px"
              label="实际到访时间"
              prop="date_time_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择实际到访时间',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-time-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="选择到访时间"
                  :editable="true"
                  v-model="modelOption.date_time_picker_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_time_picker_2"
              id="date_time_picker_2"
              class="date_time_picker_2"
              label-width="140px"
              label="实际离开时间"
              prop="date_time_picker_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择实际离开时间',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-time-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="选择离开时间"
                  :editable="true"
                  v-model="modelOption.date_time_picker_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_3"
              id="textarea_3"
              class="textarea_3"
              label-width="140px"
              label="备注"
              prop="textarea_3"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入备注信息"
                  v-model="modelOption.textarea_3"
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
import mixin from "./VisitorManagement";
import mixinConfig from "./VisitorManagementConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "VisitorManagement",
  components: {},
  data() {
    return {
      modelOption: {
        date_time_picker_1: "",
        date_time_picker_2: "",
        select_2: "",
        select_1: "",
        textarea_3: "",
        textarea_1: "",
        textarea_2: "",
        date_range_picker_1: "",
        date_time_range_picker_1: "",
        radio_1: "",
        select_4: "",
        select_3: "",
        input_1: "",
        input_2: "",
        input_3: "",
        input_4: "",
      },
      dialog4Flag: false,
      dialog3Flag: false,
      descriptions4DescriptionsData: {
        LiKaiShiJian3: "2023-06-15 11:45:36",
        DengJiRenYuan4: "李前台",
        DaoFangShiJian2: "2023-06-15 09:55:22",
        DaoFangZhuangTai1: "已到访",
      },
      descriptions3DescriptionsData: {
        ShenPiZhuangTai1: "已通过",
        ShenPiBeiZhu4: "同意访问",
        ShenPiShiJian2: "2023-06-14 15:30:45",
        ShenPiRen3: "王经理",
      },
      descriptions2DescriptionsData: {
        LaiFangShiYou7: "项目合作洽谈",
        BeiFangRen5: "李四",
        ShenFenZhengHao3: "110101199001011234",
        YuYueShiJian6: "2023-06-15 10:00 至 2023-06-15 12:00",
        FangKeXingMing1: "张三",
        BeiFangBuMen4: "技术部",
        LianXiFangShi2: "13800138000",
      },
      dialog2Flag: false,
      descriptions1DescriptionsData: {
        LaiFangShiYou7: "项目合作洽谈",
        BeiFangRen5: "李四",
        ShenFenZhengHao3: "110101199001011234",
        YuYueShiJian6: "2023-06-15 10:00 至 2023-06-15 12:00",
        FangKeXingMing1: "张三",
        BeiFangBuMen4: "技术部",
        LianXiFangShi2: "13800138000",
      },
      dialog1Flag: false,
      table1List: [
        {
          hostName: "李四",
          visitorName: "张三",
          appointmentTime: "2023-06-15 10:00-12:00",
          phone: "13800138000",
          id: "ioMbcR",
          department: "技术部",
          status: "pending",
        },
        {
          hostName: "赵六",
          visitorName: "王五",
          appointmentTime: "2023-06-16 14:00-16:00",
          phone: "13900139000",
          id: "rKsBmw",
          department: "行政部",
          status: "approved",
        },
        {
          hostName: "孙八",
          visitorName: "钱七",
          appointmentTime: "2023-06-15 09:00-11:00",
          phone: "13700137000",
          id: "DverJL",
          department: "财务部",
          status: "visited",
        },
        {
          hostName: "吴十",
          visitorName: "周九",
          appointmentTime: "2023-06-14 13:00-15:00",
          phone: "13600136000",
          id: "FOTbtR",
          department: "人力资源部",
          status: "left",
        },
        {
          hostName: "王经理",
          visitorName: "郑十一",
          appointmentTime: "2023-06-14 10:00-11:30",
          phone: "13500135000",
          id: "mEOzLF",
          department: "市场部",
          status: "rejected",
        },
        {
          hostName: "赵六",
          visitorName: "王五",
          appointmentTime: "2023-06-16 14:00-16:00",
          phone: "13900139000",
          department: "市场部",
          status: "approved",
        },
        {
          hostName: "孙八",
          visitorName: "陈七",
          appointmentTime: "2023-06-17 09:00-11:00",
          phone: "13700137000",
          department: "人事部",
          status: "rejected",
        },
        {
          hostName: "周十",
          visitorName: "李九",
          appointmentTime: "2023-06-18 13:00-15:00",
          phone: "13600136000",
          department: "财务部",
          status: "pending",
        },
        {
          hostName: "吴十二",
          visitorName: "赵十一",
          appointmentTime: "2023-06-19 10:00-12:00",
          phone: "13500135000",
          department: "行政部",
          status: "approved",
        },
        {
          hostName: "郑十四",
          visitorName: "钱十三",
          appointmentTime: "2023-06-20 11:00-13:00",
          phone: "13400134000",
          department: "研发部",
          status: "rejected",
        },
        {
          hostName: "王十六",
          visitorName: "孙十五",
          appointmentTime: "2023-06-21 15:00-17:00",
          phone: "13300133000",
          department: "销售部",
          status: "pending",
        },
        {
          hostName: "冯十八",
          visitorName: "周十七",
          appointmentTime: "2023-06-22 09:00-11:00",
          phone: "13200132000",
          department: "客服部",
          status: "approved",
        },
        {
          hostName: "陈二十",
          visitorName: "吴十九",
          appointmentTime: "2023-06-23 14:00-16:00",
          phone: "13100131000",
          department: "运营部",
          status: "rejected",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 13,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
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
              tagName: "待审批",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "pending",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已通过",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "approved",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已拒绝",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "rejected",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已到访",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "visited",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已离开",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "left",
            },
          ],
        },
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
    dialog2Flag(val) {
      if (!val) {
        this.$refs.form_2.resetFields();
      }
    },
    dialog4Flag(val) {
      if (!val) {
        this.$refs.form_3.resetFields();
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
    .search_1 {
      padding: 15px 15px 0px 0px;
      background-color: #fff;
      margin: 0px 0px 20px 0px;
      border-radius: 4px;
      width: 100%;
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
    .input_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_time_range_picker_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 600px;
  box-sizing: border-box;
  .descriptions_1 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
  .normal_6 {
    margin: 20px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 20px;
    .form_2 {
      box-sizing: border-box;
      .radio_1 {
        width: 100%;
        box-sizing: border-box;
      }
      .textarea_2 {
        width: 100%;
        box-sizing: border-box;
      }
    }
  }
}
.dialog_3 {
  width: 700px;
  box-sizing: border-box;
  .descriptions_2 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
  .descriptions_3 {
    padding: 0px 0px 0px 0px;
    margin: 20px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 20px;
  }
  .descriptions_4 {
    padding: 0px 0px 0px 0px;
    margin: 20px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 20px;
  }
}
.dialog_4 {
  width: 500px;
  box-sizing: border-box;
  .form_3 {
    box-sizing: border-box;
    .date_time_picker_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_time_picker_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_3 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
</style>

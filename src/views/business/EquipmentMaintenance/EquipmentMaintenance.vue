<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="设备运维管理"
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
              text="设备总数"
            />
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              text="256"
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
              text="待维修设备"
            />
            <text-component id="text_5" ref="text_5" class="text_5" text="18" />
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
              text="运行正常设备"
            />
            <text-component
              id="text_7"
              ref="text_7"
              class="text_7"
              text="238"
            />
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
              text="本月巡检完成率"
            />
            <text-component
              id="text_9"
              ref="text_9"
              class="text_9"
              text="92%"
            />
          </normal-component>
        </flex-component>
      </flex-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 设备名称 </span>
          <input-component
            ref="input_1"
            id="input_1"
            class="input_1"
            placeholder="请输入设备名称"
            style="width: 250px"
            v-model="modelOption.input_1"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 设备类型 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 250px"
            placeholder="请选择设备类型"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 设备状态 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 250px"
            placeholder="请选择设备状态"
            :compReadonly="false"
            v-model="modelOption.select_2"
            :optionItem="select2OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 负责部门 </span>
          <select-component
            ref="select_3"
            id="select_3"
            class="select_3"
            style="width: 250px"
            placeholder="请选择负责部门"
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
      <flex-component id="flex_7" ref="flex_7" class="flex_7">
        <button-component
          id="button_1"
          ref="button_1"
          class="button_1"
          icon="Plus"
          buttonText="新增设备"
        />
        <button-component
          id="button_2"
          ref="button_2"
          class="button_2"
          type="warning"
          icon="Warning"
          buttonText="报修登记"
        />
      </flex-component>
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
            prop="deviceName"
            label="设备名称"
            width=""
            minWidth="150"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="deviceType"
            label="设备类型"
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
                :configObject="table1CustomData.deviceType.configData"
                :filterArray="table1CustomData.deviceType.filterData"
                :columnValue="scope.row.deviceType"
              />
            </template>
          </el-table-column>
          <el-table-column
            prop="location"
            label="安装位置"
            width=""
            minWidth="150"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="maintainer"
            label="维护负责人"
            width=""
            minWidth="120"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="status"
            label="运行状态"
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
            prop="lastMaintenance"
            label="最近检修时间"
            width=""
            minWidth="150"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <!-- 操作列 -->
          <el-table-column
            label="操作"
            type="operateButton"
            width="380"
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
                  buttonText="设备详情"
                />
                <button-component
                  icon=""
                  type="success"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="巡检计划"
                />
                <button-component
                  icon=""
                  type="warning"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="报修处理"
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
        title="新增设备"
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
              label="设备名称"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入设备名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入设备名称"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="设备类型"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择设备类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择设备类型"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="型号规格"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入型号规格',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入型号规格"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="安装位置"
              prop="input_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入安装位置',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入安装位置"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_1"
              id="date_picker_1"
              class="date_picker_1"
              label-width="140px"
              label="购入时间"
              prop="date_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择购入时间',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择购入时间"
                  :editable="true"
                  v-model="modelOption.date_picker_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_5"
              id="input_5"
              class="input_5"
              label-width="140px"
              label="维护负责人"
              prop="input_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入维护负责人',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入维护负责人"
                  v-model="modelOption.input_5"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_2"
              id="date_picker_2"
              class="date_picker_2"
              label-width="140px"
              label="保修期限"
              prop="date_picker_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择保修期限',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择保修期限"
                  :editable="true"
                  v-model="modelOption.date_picker_2"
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
        title="报修处理"
        confirmButtonText="提交"
        v-model:dialogVisible="dialog2Flag"
      >
        <descriptions-component
          id="descriptions_1"
          class="descriptions_1"
          title="故障信息"
          :column="1"
          :descriptionsItem="descriptions1DescriptionsItem"
          :descriptionsData="descriptions1DescriptionsData"
        />
        <!-- 表单组件 -->
        <web-form-component
          id="form_2"
          class="form_2 form-render-box"
          ref="form_2"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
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
              label="处理记录"
              prop="textarea_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入处理记录',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入处理记录"
                  rows="4"
                  v-model="modelOption.textarea_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_6"
              id="input_6"
              class="input_6"
              label-width="140px"
              label="维修人员"
              prop="input_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入维修人员',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入维修人员"
                  v-model="modelOption.input_6"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_time_picker_1"
              id="date_time_picker_1"
              class="date_time_picker_1"
              label-width="140px"
              label="维修完成时间"
              prop="date_time_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择维修完成时间',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-time-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择维修完成时间"
                  :editable="true"
                  v-model="modelOption.date_time_picker_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="800px"
        title="设备详情"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog3Flag"
      >
        <!-- 选项卡 -->
        <el-tabs
          id="tabs_1"
          class="tabs_1 tabs-render-box default-tabs custom-tabs-default"
          :style="{ '--tabsItemColor': '#303133' }"
          v-model="tabs1ActiveName"
          tab-position="top"
          type=""
        >
          <el-tab-pane name="Cytfpe" label="基本信息">
            <template v-if="tabs1ActiveName === 'Cytfpe'">
              <descriptions-component
                id="descriptions_2"
                class="descriptions_2"
                title=""
                :column="2"
                :descriptionsItem="descriptions2DescriptionsItem"
                :descriptionsData="descriptions2DescriptionsData"
              />
            </template>
          </el-tab-pane>
          <el-tab-pane name="Vzthcj" label="维护记录">
            <template v-if="tabs1ActiveName === 'Vzthcj'">
              <!-- 高级表格 -->
              <div id="table_2" class="table_2 table-render-box">
                <el-table
                  class="custom-table-default"
                  highlight-current-row
                  :data="table2List"
                  :tooltip-options="{
                    'popper-class':
                      'custom-table-tool-tips-default table-tool-tips',
                  }"
                  :style="{ '--lineHeight': '23px' }"
                  @select="table2Select"
                  @select-all="table2SelectAll"
                  :stripe="true"
                  :border="true"
                  max-height="300"
                >
                  <!-- 表格列 -->
                  <el-table-column
                    prop="date"
                    label="维护日期"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="type"
                    label="维护类型"
                    width=""
                    minWidth="100"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="person"
                    label="维护人员"
                    width=""
                    minWidth="100"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="content"
                    label="维护内容"
                    width=""
                    minWidth="200"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="result"
                    label="维护结果"
                    width=""
                    minWidth="100"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                </el-table>
                <el-pagination
                  background
                  :popper-class="$setPopperClass('default')"
                  layout="total, sizes, prev, pager, next, jumper"
                  class="custom-pagination-default"
                  :total="table2Total"
                  v-model:page-size="table2PageSize"
                  :page-sizes="[10, 20, 50, 100]"
                  v-model:current-page="table2PageNumber"
                >
                </el-pagination>
              </div>
            </template>
          </el-tab-pane>
          <el-tab-pane name="Wxonmi" label="巡检记录">
            <template v-if="tabs1ActiveName === 'Wxonmi'">
              <!-- 高级表格 -->
              <div id="table_3" class="table_3 table-render-box">
                <el-table
                  class="custom-table-default"
                  highlight-current-row
                  :data="table3List"
                  :tooltip-options="{
                    'popper-class':
                      'custom-table-tool-tips-default table-tool-tips',
                  }"
                  :style="{ '--lineHeight': '23px' }"
                  @select="table3Select"
                  @select-all="table3SelectAll"
                  :stripe="true"
                  :border="true"
                  max-height="300"
                >
                  <!-- 表格列 -->
                  <el-table-column
                    prop="date"
                    label="巡检日期"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="person"
                    label="巡检人员"
                    width=""
                    minWidth="100"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="items"
                    label="巡检项目"
                    width=""
                    minWidth="200"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="status"
                    label="巡检结果"
                    width=""
                    minWidth="100"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                    <template #default="scope">
                      <component
                        :is="$tableUtils.setTableColumnCompName('tagText')"
                        :style="
                          $tableUtils.setConfigureComponentStyle('center')
                        "
                        :configObject="table3CustomData.status.configData"
                        :filterArray="table3CustomData.status.filterData"
                        :columnValue="scope.row.status"
                      />
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="remark"
                    label="备注"
                    width=""
                    minWidth="150"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                </el-table>
                <el-pagination
                  background
                  :popper-class="$setPopperClass('default')"
                  layout="total, sizes, prev, pager, next, jumper"
                  class="custom-pagination-default"
                  :total="table3Total"
                  v-model:page-size="table3PageSize"
                  :page-sizes="[10, 20, 50, 100]"
                  v-model:current-page="table3PageNumber"
                >
                </el-pagination>
              </div>
            </template>
          </el-tab-pane>
        </el-tabs>
      </dialog-component>
      <dialog-component
        id="dialog_4"
        class="dialog_4"
        width="700px"
        title="巡检计划设置"
        confirmButtonText="保存"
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
              ref="input_7"
              id="input_7"
              class="input_7"
              label-width="140px"
              label="设备名称"
              prop="input_7"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder=""
                  :compDisabled="true"
                  v-model="modelOption.input_7"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_6"
              id="select_6"
              class="select_6"
              label-width="140px"
              label="巡检周期"
              prop="select_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择巡检周期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择巡检周期"
                  :compReadonly="false"
                  v-model="modelOption.select_6"
                  :optionItem="select6OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_8"
              id="input_8"
              class="input_8"
              label-width="140px"
              label="巡检人员"
              prop="input_8"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入巡检人员',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入巡检人员"
                  v-model="modelOption.input_8"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="checkbox_1"
              id="checkbox_1"
              class="checkbox_1"
              label-width="140px"
              label="巡检项目"
              prop="checkbox_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择巡检项目',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <checkbox-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :compReadonly="false"
                  v-model:value="modelOption.checkbox_1"
                  :optionItem="checkbox1OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_3"
              id="date_picker_3"
              class="date_picker_3"
              label-width="140px"
              label="开始日期"
              prop="date_picker_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择开始日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择开始日期"
                  :editable="true"
                  v-model="modelOption.date_picker_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_2"
              id="textarea_2"
              class="textarea_2"
              label-width="140px"
              label="备注"
              prop="textarea_2"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入备注信息"
                  v-model="modelOption.textarea_2"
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
import mixin from "./EquipmentMaintenance";
import mixinConfig from "./EquipmentMaintenanceConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "EquipmentMaintenance",
  components: {},
  data() {
    return {
      modelOption: {
        date_picker_3: "",
        date_time_picker_1: "",
        date_picker_2: "",
        date_picker_1: "",
        input_5: "",
        input_6: "",
        input_7: "",
        input_8: "",
        select_2: "",
        select_1: "",
        textarea_1: "",
        textarea_2: "",
        select_4: "",
        select_3: "",
        select_6: "",
        checkbox_1: "",
        select_5: "",
        input_1: "",
        input_2: "",
        input_3: "",
        input_4: "",
      },
      dialog4Flag: false,
      dialog3Flag: false,
      tabs1ActiveName: "Cytfpe",
      table3List: [
        {
          date: "2023-07-10",
          remark: "设备运行正常",
          person: "张明",
          id: "ktPuwN",
          items: "外观检查、运行状态、温度检测",
          status: "normal",
        },
        {
          date: "2023-07-03",
          remark: "设备运行正常",
          person: "李华",
          id: "oUVWeH",
          items: "外观检查、运行状态、噪音检测",
          status: "normal",
        },
        {
          date: "2023-06-26",
          remark: "温度偏高，已调整",
          person: "张明",
          id: "xtaiZV",
          items: "外观检查、运行状态、温度检测",
          status: "abnormal",
        },
        {
          date: "2023-06-19",
          remark: "设备运行正常",
          person: "王刚",
          id: "eAwXQN",
          items: "外观检查、运行状态、电气安全",
          status: "normal",
        },
        {
          date: "2023-06-12",
          remark: "已清洁过滤器",
          person: "李华",
          id: "PtkfTa",
          items: "外观检查、运行状态、过滤器清洁",
          status: "normal",
        },
      ],
      table3TableRow: {},
      table3PageNumber: 1,
      table3PageSize: 10,
      table3Total: 5,
      table3Selected: [],
      table3SortField: "",
      table3SortType: "",
      table3CustomData: {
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
              tagType: "warning",
              text: "",
              value: "abnormal",
            },
          ],
        },
      },
      table2List: [
        {
          date: "2023-06-15",
          type: "定期保养",
          content: "清洗过滤网，检查制冷系统",
          result: "正常",
          person: "李工",
          id: "RPuGgZ",
        },
        {
          date: "2023-03-20",
          type: "故障维修",
          content: "更换压缩机传感器",
          result: "已修复",
          person: "李工、张工",
          id: "hecQgZ",
        },
        {
          date: "2022-12-10",
          type: "定期保养",
          content: "清洗冷凝器，检查制冷剂压力",
          result: "正常",
          person: "李工",
          id: "LKvJxf",
        },
        {
          date: "2022-09-05",
          type: "定期保养",
          content: "清洗过滤网，检查电气系统",
          result: "正常",
          person: "李工",
          id: "ydsnNF",
        },
        {
          date: "2022-06-18",
          type: "故障维修",
          content: "更换控制板",
          result: "已修复",
          person: "外部厂商",
          id: "oBrHTl",
        },
      ],
      table2TableRow: {},
      table2PageNumber: 1,
      table2PageSize: 10,
      table2Total: 5,
      table2Selected: [],
      table2SortField: "",
      table2SortType: "",
      descriptions2DescriptionsData: {
        SheBeiMingCheng1: "中央空调主机",
        XingHaoGuiGe3: "KFR-72LW/26GLC22",
        ShiYongNianXian12: "10年",
        BaoXiuQiXian7: "2025-03-14",
        SheBeiBianHao11: "AC-2022-0315-001",
        YunXingZhuangTai8: "正常运行",
        GouRuShiJian5: "2022-03-15",
        GongYingShang10: "广州市冷暖设备有限公司",
        SheBeiLeiXing2: "空调设备",
        WeiHuFuZeRen6: "李工",
        AnZhuangWeiZhi4: "A栋3楼机房",
        ShengChanChangShang9: "格力电器股份有限公司",
      },
      dialog2Flag: false,
      descriptions1DescriptionsData: {
        SheBeiMingCheng1: "中央空调主机",
        GuZhangLeiXing2: "制冷效果差",
        BaoXiuRen5: "张明",
        BaoXiuShiJian4: "2023-07-15 09:30:45",
        GuZhangMiaoShu3: "空调运行时制冷效果明显下降，出风温度较高",
      },
      dialog1Flag: false,
      table1List: [
        {
          deviceType: "air_conditioner",
          deviceName: "中央空调主机",
          maintainer: "李工",
          lastMaintenance: "2023-06-15",
          location: "A栋3楼机房",
          id: "rihJko",
          status: "normal",
        },
        {
          deviceType: "elevator",
          deviceName: "1号电梯",
          maintainer: "王师傅",
          lastMaintenance: "2023-06-20",
          location: "A栋主楼",
          id: "Yefmzj",
          status: "normal",
        },
        {
          deviceType: "fire_equipment",
          deviceName: "消防喷淋系统",
          maintainer: "张工",
          lastMaintenance: "2023-05-10",
          location: "B栋全楼层",
          id: "PwvDOn",
          status: "pending_repair",
        },
        {
          deviceType: "power_supply",
          deviceName: "配电箱A-12",
          maintainer: "刘工",
          lastMaintenance: "2023-07-01",
          location: "C栋地下室",
          id: "eqnCbM",
          status: "normal",
        },
        {
          deviceType: "surveillance",
          deviceName: "监控摄像头B-23",
          maintainer: "赵工",
          lastMaintenance: "2023-04-25",
          location: "园区东门",
          id: "HSxAdz",
          status: "repairing",
        },
        {
          deviceType: "elevator",
          deviceName: "2号电梯",
          maintainer: "王师傅",
          lastMaintenance: "2023-06-18",
          location: "B栋主楼",
          id: "WYGmVg",
          status: "normal",
        },
        {
          deviceType: "air_conditioner",
          deviceName: "分体空调A-15",
          maintainer: "李工",
          lastMaintenance: "2023-05-20",
          location: "A栋5楼会议室",
          id: "KAOoWq",
          status: "pending_repair",
        },
        {
          deviceType: "fire_equipment",
          deviceName: "消防报警器",
          maintainer: "张工",
          lastMaintenance: "2023-06-05",
          location: "C栋各楼层",
          id: "Icuyxh",
          status: "normal",
        },
        {
          deviceType: "power_supply",
          deviceName: "配电箱B-08",
          maintainer: "刘工",
          lastMaintenance: "2023-03-15",
          location: "B栋地下室",
          id: "vqcgKm",
          status: "disabled",
        },
        {
          deviceType: "surveillance",
          deviceName: "监控摄像头A-11",
          maintainer: "赵工",
          lastMaintenance: "2023-06-30",
          location: "园区西门",
          id: "gkeLYj",
          status: "normal",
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
        deviceType: {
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
              tagName: "空调设备",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "air_conditioner",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "电梯设备",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "elevator",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "消防设备",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "fire_equipment",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "供电设备",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "power_supply",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "监控设备",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "surveillance",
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
              tagName: "正常运行",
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
              tagName: "待维修",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "pending_repair",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "维修中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "repairing",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已停用",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "disabled",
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

    table2Select(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2SelectAll(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2Mounted() {},

    table3Select(eventParam) {
      this.table3Selected.length = 0;
      eventParam.forEach((item) => {
        this.table3Selected.push(item);
      });
    },

    table3SelectAll(eventParam) {
      this.table3Selected.length = 0;
      eventParam.forEach((item) => {
        this.table3Selected.push(item);
      });
    },

    table3Mounted() {},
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
      .select_2 {
        box-sizing: border-box;
      }
      .select_3 {
        box-sizing: border-box;
      }
    }
    .flex_7 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .button_1 {
        box-sizing: border-box;
        margin-left: 0px;
      }
      .button_2 {
        box-sizing: border-box;
        margin-left: 10px;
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
    .select_4 {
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
    .date_picker_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_picker_2 {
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
  .form_2 {
    margin: 20px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 20px;
    .select_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_6 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_time_picker_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_3 {
  width: 800px;
  box-sizing: border-box;
  .tabs_1 {
    box-sizing: border-box;
    .descriptions_2 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
    .table_2 {
      width: 100%;
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
    .table_3 {
      width: 100%;
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
  }
}
.dialog_4 {
  width: 700px;
  box-sizing: border-box;
  .form_3 {
    box-sizing: border-box;
    .input_7 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_6 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_8 {
      width: 100%;
      box-sizing: border-box;
    }
    .checkbox_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_picker_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_2 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
</style>

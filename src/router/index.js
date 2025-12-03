import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/AsideSkeleton.vue"),
    redirect: { name: "DashboardOverview" },
    children: [
      {
        path: "DashboardOverview",
        name: "DashboardOverview",
        meta: { activeMenuIndex: "DashboardOverview"},
        component: () => import("@/views/business/DashboardOverview/DashboardOverview.vue"),
      },
      {
        path: "VisitorManagement",
        name: "VisitorManagement",
        meta: { activeMenuIndex: "VisitorManagement"},
        component: () => import("@/views/business/VisitorManagement/VisitorManagement.vue"),
      },
      {
        path: "VehicleManagement",
        name: "VehicleManagement",
        meta: { activeMenuIndex: "VehicleManagement"},
        component: () => import("@/views/business/VehicleManagement/VehicleManagement.vue"),
      },
      {
        path: "SecurityAlarmMonitoring",
        name: "SecurityAlarmMonitoring",
        meta: { activeMenuIndex: "SecurityAlarmMonitoring"},
        component: () => import("@/views/business/SecurityAlarmMonitoring/SecurityAlarmMonitoring.vue"),
      },
      {
        path: "EquipmentMaintenance",
        name: "EquipmentMaintenance",
        meta: { activeMenuIndex: "EquipmentMaintenance"},
        component: () => import("@/views/business/EquipmentMaintenance/EquipmentMaintenance.vue"),
      },
      {
        path: "DataAnalysis",
        name: "DataAnalysis",
        meta: { activeMenuIndex: "DataAnalysis"},
        component: () => import("@/views/business/DataAnalysis/DataAnalysis.vue"),
      },
      {
        path: "ParkIncomeExpenseStatisticsJdnbmkc",
        name: "ParkIncomeExpenseStatisticsJdnbmkc",
        meta: { activeMenuIndex: "ParkIncomeExpenseStatisticsJdnbmkc"},
        component: () => import("@/views/business/ParkIncomeExpenseStatisticsJdnbmkc/ParkIncomeExpenseStatisticsJdnbmkc.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});

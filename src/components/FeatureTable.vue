<template>
    <el-table
      :data="tableData"
      border
      stripe
      style="width: 100%"
      height="600"
    >
      <!-- 固定前两列 -->
      <el-table-column fixed label="Category" width="260" prop="group" />
      <el-table-column fixed label="Feature" width="300" prop="name" />
  
      <!-- 动态版本列，只渲染勾选的版本 -->
      <el-table-column
        v-for="v in selectedVersions"
        :key="v"
        :label="`PG ${v}`"
        align="center"
        :min-width="90"
      >
        <template #default="{ row }">
          <el-icon v-if="row.versions[v]" color="#67C23A"><Check /></el-icon>
          <span v-else>—</span>
        </template>
      </el-table-column>
    </el-table>
  </template>
  
  <script setup>
  import { computed } from 'vue'
  import { Check } from '@element-plus/icons-vue'
  import { useFeatureStore } from '@/store/featureStore'
  
  const store = useFeatureStore()
  
  // 表格数据：只按搜索/分类过滤
  const tableData = computed(() => store.filteredRows)
  
  // 当前勾选的版本列
  const selectedVersions = computed(() => store.selectedVersions)
  </script>
  
  <style scoped>
  .el-table__body-wrapper {
    overflow-x: auto;
  }
  
  .el-table td {
    text-align: center;
  }
  </style>
  
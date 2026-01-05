<template>
    <el-table
      :data="tableData"
      border
      stripe
      style="width: 100%"
      :header-cell-style="{ background: '#f5f7fa' }"
      height="600"
      :max-height="600"
      :scroll-x="true"
    >
      <!-- 固定宽度列 -->
      <el-table-column
        prop="group"
        label="Category"
        width="260"
        fixed
      />
      <el-table-column
        prop="name"
        label="Feature"
        width="300"
        fixed
      />
  
      <!-- 动态版本列 -->
      <el-table-column
        v-for="v in visibleVersions"
        :key="v"
        :label="`PG ${v}`"
        align="center"
        :min-width="90"
      >
        <template #default="{ row }">
          <el-icon v-if="row.versions[v]" color="#67C23A">
            <Check />
          </el-icon>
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
  
  const tableData = computed(() => store.filteredRows)
  
  // 动态列
  const visibleVersions = computed(() =>
    store.selectedVersions.length
      ? store.selectedVersions
      : store.allVersions
  )
  </script>
  
  <style scoped>
  /* 表格滚动 */
  .el-table__body-wrapper {
    overflow-x: auto;
  }
  
  /* 让表格整体自适应宽度 */
  .el-table {
    table-layout: fixed;
  }
  
  /* 动态列内容居中 */
  .el-table td {
    text-align: center;
  }
  </style>
  
<template>
    <el-card shadow="never" style="margin-bottom: 16px">
      <el-row :gutter="16" align="middle">
        <!-- 分类选择 -->
        <el-col :span="6">
          <el-select
            v-model="selectedGroup"
            placeholder="选择分类"
            clearable
          >
            <el-option
              v-for="g in groups"
              :key="g"
              :label="g"
              :value="g"
            />
          </el-select>
        </el-col>
  
        <!-- 搜索框 -->
        <el-col :span="6">
          <el-input
            v-model="keyword"
            placeholder="搜索特性..."
            clearable
          />
        </el-col>
  
        <!-- 版本选择 -->
        <el-col :span="12">
          <el-checkbox-group v-model="selectedVersions">
            <el-checkbox
              v-for="v in versions"
              :key="v"
              :label="v"
            >
              PG {{ v }}
            </el-checkbox>
          </el-checkbox-group>
        </el-col>
      </el-row>
    </el-card>
  </template>
  
  <script setup>
  import { computed, onMounted } from 'vue'
  import { useFeatureStore } from '@/store/featureStore'
  
  const store = useFeatureStore()
  
  const versions = computed(() => store.allVersions)
  const groups = computed(() => store.allGroups)
  
  const selectedGroup = computed({
    get: () => store.selectedGroup,
    set: v => (store.selectedGroup = v)
  })
  
  const selectedVersions = computed({
    get: () => store.selectedVersions,
    set: v => (store.selectedVersions = v)
  })
  
  const keyword = computed({
    get: () => store.keyword,
    set: v => (store.keyword = v)
  })
  
  // 初始化默认勾选最新 5 个版本
  onMounted(() => {
    store.initDefaultVersions()
  })
  </script>
  
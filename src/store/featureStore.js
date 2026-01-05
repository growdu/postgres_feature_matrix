import { defineStore } from 'pinia'
import matrix from '@/data/featureMatrix.json'

export const useFeatureStore = defineStore('feature', {
  state: () => ({
    matrix,
    selectedVersions: [],
    keyword: '',
    selectedGroup: null
  }),

  getters: {
    allVersions(state) {
      const f = state.matrix[0]?.features[0]
      return f ? Object.keys(f.versions).sort((a, b) => b - a) : []
    },

    allGroups(state) {
      return state.matrix.map(g => g.group)
    },

    // 行过滤只按搜索关键词和分类
    filteredRows(state) {
      return state.matrix.flatMap(group => {
        if (state.selectedGroup && group.group !== state.selectedGroup) return []
        return group.features.filter(f =>
          f.name.toLowerCase().includes(state.keyword.toLowerCase())
        ).map(f => ({
          group: group.group,
          name: f.name,
          versions: f.versions
        }))
      })
    }
  },

  actions: {
    // 初始化默认勾选最新五个版本
    initDefaultVersions() {
      const versions = this.allVersions
      this.selectedVersions = versions.slice(0, 5)
    }
  }
})

import { defineStore } from 'pinia'
import matrix from '@/data/featureMatrix.json'

export const useFeatureStore = defineStore('feature', {
  state: () => ({
    matrix,
    selectedVersions: [],
    keyword: '',
    selectedGroup: null  // 新增：选择分类
  }),

  getters: {
    allVersions(state) {
      const f = state.matrix[0]?.features[0]
      return f ? Object.keys(f.versions).sort((a, b) => b - a) : []
    },

    allGroups(state) {
      return state.matrix.map(g => g.group)
    },

    filteredRows(state) {
      return state.matrix.flatMap(group => {
        if (state.selectedGroup && group.group !== state.selectedGroup) return []

        return group.features
          .filter(f =>
            f.name.toLowerCase().includes(state.keyword.toLowerCase())
          )
          .map(f => ({
            group: group.group,
            name: f.name,
            versions: f.versions
          }))
      })
    }
  }
})

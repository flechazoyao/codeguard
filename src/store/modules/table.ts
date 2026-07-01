import { defineStore } from 'pinia'
import { ref } from 'vue'
import { TableSizeEnum } from '@/enums/formEnum'

export const useTableStore = defineStore(
  'tableStore',
  () => {
    const tableSize = ref<TableSizeEnum>(TableSizeEnum.DEFAULT)
    const isZebra = ref(true)
    const isBorder = ref(false)
    const isHeaderBackground = ref(true)
    const isFullScreen = ref(false)

    const setTableSize = (size: TableSizeEnum) => {
      tableSize.value = size
    }

    const setIsZebra = (zebra: boolean) => {
      isZebra.value = zebra
    }

    const setIsBorder = (border: boolean) => {
      isBorder.value = border
    }

    const setIsHeaderBackground = (background: boolean) => {
      isHeaderBackground.value = background
    }

    const setIsFullScreen = (fullscreen: boolean) => {
      isFullScreen.value = fullscreen
    }

    return {
      tableSize,
      isZebra,
      isBorder,
      isHeaderBackground,
      isFullScreen,
      setTableSize,
      setIsZebra,
      setIsBorder,
      setIsHeaderBackground,
      setIsFullScreen
    }
  },
  {
    persist: {
      key: 'table',
      storage: localStorage
    }
  }
)

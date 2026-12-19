import Teek from 'vitepress-theme-teek'
import './style/custom.css'

/**
 * 直接复用 Teek 官方主题入口。
 * 站内没有拷贝任何主题源码，也没有重写内置 Vue 组件：
 * 功能开关全部在 config.mts 的 teekConfig 中，视觉微调全部在 style/custom.css 中。
 */
export default Teek

import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import HomePage from './HomePage.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout),
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
  }
}

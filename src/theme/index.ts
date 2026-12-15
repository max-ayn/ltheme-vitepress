import './styles/fonts.css'
import './styles/tokens.css'
import './styles/base.css'

import './styles/components/layout.css'
import './styles/components/sidebar.css'
import './styles/components/footer.css'
import './styles/components/content.css'
import './styles/components/table.css'
import './styles/components/cta.css'
import './styles/components/code.css'
import './styles/components/custom-block.css'
import './styles/components/sidenotes.css'
import './styles/components/media.css'
import './styles/components/paginator.css'
import './styles/components/not-found.css'

import Layout from './Layout.vue'
import type { Theme } from 'vitepress'
import LTWritingArchive from './components/LTWritingArchive.vue'
import NotFound from './NotFound.vue'

export default {
  Layout,
  NotFound: NotFound,
  enhanceApp({ app }) {
    app.component('LTWritingArchive', LTWritingArchive)
  }
} satisfies Theme

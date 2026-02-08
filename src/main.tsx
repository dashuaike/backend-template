import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import enUS from 'antd/locale/en_US'
import { useTranslation } from 'react-i18next'
import './i18n'
import { createAppRouter } from './router'
import './index.css'

const router = createAppRouter()

const localeMap: Record<string, typeof zhCN> = {
  zh: zhCN,
  en: enUS,
}

function Root() {
  const { i18n } = useTranslation()
  const antdLocale = localeMap[i18n.language] ?? zhCN

  return (
    <ConfigProvider locale={antdLocale}>
      <RouterProvider router={router} />
    </ConfigProvider>
  )
}

createRoot(document.getElementById('root')!).render(<Root />)

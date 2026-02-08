import { useTranslation } from 'react-i18next'
import { Card, Typography } from 'antd'

const { Title, Paragraph } = Typography

export default function About() {
  const { t } = useTranslation()
  return (
    <div style={{ padding: 24 }}>
      <Card>
        <Title level={3}>{t('menu.about')}</Title>
        <Paragraph>基于 React 19 + Ant Design + Zustand + i18n 的后台管理模板，支持多语言与 Tab 页缓存。</Paragraph>
      </Card>
    </div>
  )
}

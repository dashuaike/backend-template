import { useTranslation } from 'react-i18next'
import { Card, Typography } from 'antd'

const { Title, Paragraph } = Typography

export default function System() {
  const { t } = useTranslation()
  return (
    <div style={{ padding: 24 }}>
      <Card>
        <Title level={3}>{t('menu.system')}</Title>
        <Paragraph>系统功能页面。</Paragraph>
      </Card>
    </div>
  )
}

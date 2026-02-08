import { useTranslation } from 'react-i18next'
import { Card, Typography } from 'antd'

const { Title, Paragraph } = Typography

export default function SystemManage() {
  const { t } = useTranslation()
  return (
    <div style={{ padding: 24 }}>
      <Card>
        <Title level={3}>{t('menu.systemManageNested')}</Title>
        <Paragraph>嵌套路由：系统管理（/system/manage）。</Paragraph>
      </Card>
    </div>
  )
}

import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { Card, Typography, Space } from 'antd'
import MultiOpenLink from '@/components/MultiOpenLink'

const { Title, Paragraph } = Typography

export default function Docs() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const id = searchParams.get('id') ?? '-'

  return (
    <div style={{ padding: 24 }}>
      <Card>
        <Title level={3}>{t('menu.docs')}</Title>
        <Paragraph>文档页面内容。此页面状态在切换 Tab 后会被保留（keep-alive）。</Paragraph>
        <Paragraph type="secondary">{t('docs.multiOpenHint')}</Paragraph>
        <Space>
          <MultiOpenLink to="/docs" params={{ id: '1' }}>{t('docs.openWithId', { id: '1' })}</MultiOpenLink>
          <MultiOpenLink to="/docs" params={{ id: '2' }}>{t('docs.openWithId', { id: '2' })}</MultiOpenLink>
          <MultiOpenLink to="/docs" params={{ id: '3' }}>{t('docs.openWithId', { id: '3' })}</MultiOpenLink>
        </Space>
        <Paragraph style={{ marginTop: 16 }}>
          当前 URL 参数: <code>id={id}</code>
        </Paragraph>
      </Card>
    </div>
  )
}

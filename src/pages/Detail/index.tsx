import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Card, Typography, Descriptions } from 'antd'

const { Title, Paragraph } = Typography

/** 支持传参、但不多开的页面：同一 path 只占一个 Tab，参数变化时本页内容随之更新 */
export default function Detail() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const entries = [...searchParams.entries()]

  return (
    <div style={{ padding: 24 }}>
      <Card>
        <Title level={3}>{t('menu.detail')}</Title>
        <Paragraph type="secondary">{t('detail.hint')}</Paragraph>
        {entries.length === 0 ? (
          <Paragraph>{t('detail.noParams')}</Paragraph>
        ) : (
          <Descriptions bordered size="small" column={1}>
            {entries.map(([key, value]) => (
              <Descriptions.Item key={key} label={key}>
                {value}
              </Descriptions.Item>
            ))}
          </Descriptions>
        )}
      </Card>
    </div>
  )
}

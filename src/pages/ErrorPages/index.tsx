import { useTranslation } from 'react-i18next'
import { Result, Button } from 'antd'
import { useNavigate } from 'react-router-dom'

export default function ErrorPages() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 360 }}>
      <Result
        status="403"
        title="403"
        subTitle="抱歉，您无权访问此页面。"
        extra={<Button type="primary" onClick={() => navigate('/')}>返回首页</Button>}
      />
    </div>
  )
}

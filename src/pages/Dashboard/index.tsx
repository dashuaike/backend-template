import { useTranslation } from 'react-i18next'
import { Card, Row, Col, Statistic, Space, Avatar } from 'antd'
import {
  BarChartOutlined,
  DollarOutlined,
  DownloadOutlined,
  ShoppingCartOutlined,
} from '@ant-design/icons'
import { useUserStore } from '@/stores/userStore'
import styles from './index.module.css'

export default function Dashboard() {
  const { t } = useTranslation()
  const name = useUserStore((s) => s.name)

  return (
    <div className={styles.wrapper}>
      <div className={styles.welcome}>
        <Space size="middle">
          <Avatar size={64} style={{ backgroundColor: '#1677ff' }}>
            {name.slice(0, 1)}
          </Avatar>
          <div>
            <div className={styles.greeting}>{t('dashboard.welcome', { name })}</div>
            <div className={styles.weather}>{t('dashboard.weather')}</div>
          </div>
        </Space>
        <Card size="small" className={styles.summary}>
          <Space size="large">
            <span>{t('dashboard.projects')}: 25</span>
            <span>{t('dashboard.todos')}: 4/16</span>
            <span>{t('dashboard.messages')}: 12</span>
          </Space>
        </Card>
      </div>

      <Row gutter={[16, 16]} className={styles.cards}>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.cardPink}>
            <Statistic
              title={t('dashboard.pageViews')}
              value={9725}
              prefix={<BarChartOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.cardPurple}>
            <Statistic
              title={t('dashboard.turnover')}
              value={1026}
              prefix={<DollarOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.cardBlue}>
            <Statistic
              title={t('dashboard.downloads')}
              value={970925}
              prefix={<DownloadOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.cardOrange}>
            <Statistic
              title={t('dashboard.orders')}
              value={9527}
              prefix={<ShoppingCartOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title={t('dashboard.downloadTrend')}>
            <div className={styles.chartPlaceholder}>
              <span>{t('dashboard.downloadTrend')} / {t('dashboard.registerTrend')}</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="占比">
            <div className={styles.chartPlaceholder}>环形图占位</div>
          </Card>
        </Col>
      </Row>

      <div className={styles.footer}>{t('footer.copyright')}</div>
    </div>
  )
}

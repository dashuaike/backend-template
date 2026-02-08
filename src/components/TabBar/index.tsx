import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Dropdown } from 'antd'
import type { MenuProps } from 'antd'
import { DownOutlined } from '@ant-design/icons'
import { useTabStore } from '@/stores/tabStore'
import type { TabItem } from '@/stores/tabStore'
import './index.scss'

export default function TabBar() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { tabs, activeKey, setActiveKey, removeTab, removeOtherTabs, removeAllTabs } = useTabStore()

  const handleTabClick = (tab: TabItem) => {
    setActiveKey(tab.key)
    navigate(tab.path)
  }

  const handleTabClose = (e: React.MouseEvent, key: string) => {
    e.stopPropagation()
    removeTab(key)
  }

  const handleCloseCurrent = () => {
    if (!activeKey) return
    removeTab(activeKey)
  }

  const handleCloseOthers = () => {
    if (!activeKey) return
    removeOtherTabs(activeKey)
    const tab = tabs.find((t) => t.key === activeKey)
    if (tab) navigate(tab.path)
  }

  const handleCloseAll = () => {
    removeAllTabs()
    navigate('/')
  }

  const tabActionsMenuItems: MenuProps['items'] = [
    {
      key: 'closeCurrent',
      label: t('tabs.closeCurrent'),
      disabled: tabs.length === 0,
      onClick: handleCloseCurrent,
    },
    {
      key: 'closeOthers',
      label: t('tabs.closeOthers'),
      disabled: tabs.length <= 1,
      onClick: handleCloseOthers,
    },
    {
      key: 'closeAll',
      label: t('tabs.closeAll'),
      disabled: tabs.length === 0,
      onClick: handleCloseAll,
    },
  ]

  if (tabs.length === 0) return null

  return (
    <div className="tab-bar">
      <div className="tab-list">
        {tabs.map((tab) => (
          <div
            key={tab.key}
            className={`tab-item ${activeKey === tab.key ? 'tab-item--active' : ''}`}
            onClick={() => handleTabClick(tab)}
          >
            <span>
              {tab.queryLabel ? `${t(tab.titleKey)} (${tab.queryLabel})` : t(tab.titleKey)}
            </span>
            <span
              className="tab-close"
              onClick={(e) => handleTabClose(e, tab.key)}
            >
              ×
            </span>
          </div>
        ))}
      </div>
      <Dropdown menu={{ items: tabActionsMenuItems }} trigger={['click']} placement="bottomRight">
        <span className="tab-actions" title={t('tabs.closeAll')}>
          {t('tabs.more')} <DownOutlined />
        </span>
      </Dropdown>
    </div>
  )
}

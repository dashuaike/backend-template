import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Tabs, Dropdown } from 'antd'
import type { MenuProps } from 'antd'
import { DownOutlined } from '@ant-design/icons'
import { useTabStore } from '@/stores/tabStore'
import './index.scss'

export default function TabBar() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { tabs, activeKey, setActiveKey, removeTab, removeOtherTabs, removeAllTabs } = useTabStore()

  const onChange = (key: string) => {
    setActiveKey(key)
    const tab = tabs.find((item) => item.key === key)
    if (tab) navigate(tab.path)
  }

  const onEdit = (targetKey: React.MouseEvent | React.KeyboardEvent | string, action: 'add' | 'remove') => {
    if (action === 'remove' && typeof targetKey === 'string') {
      removeTab(targetKey)
    }
  }

  const handleCloseCurrent = () => {
    if (!activeKey) return
    removeTab(activeKey)
  }

  const handleCloseOthers = () => {
    if (!activeKey) return
    removeOtherTabs(activeKey)
    const tab = tabs.find((item) => item.key === activeKey)
    if (tab) navigate(tab.path)
  }

  const handleCloseAll = () => {
    removeAllTabs()
    navigate('/')
  }

  const tabActionsMenuItems: MenuProps['items'] = [
    { key: 'closeCurrent', label: t('tabs.closeCurrent'), disabled: tabs.length === 0, onClick: handleCloseCurrent },
    { key: 'closeOthers', label: t('tabs.closeOthers'), disabled: tabs.length <= 1, onClick: handleCloseOthers },
    { key: 'closeAll', label: t('tabs.closeAll'), disabled: tabs.length === 0, onClick: handleCloseAll },
  ]

  if (tabs.length === 0) return null

  const items = tabs.map((tab) => ({
    key: tab.key,
    label: tab.queryLabel ? `${t(tab.titleKey)} (${tab.queryLabel})` : t(tab.titleKey),
    closable: true,
    children: null,
  }))

  return (
    <div className="tab-bar">
      <Tabs
        type="editable-card"
        hideAdd
        activeKey={activeKey}
        onChange={onChange}
        onEdit={onEdit}
        items={items}
        className="tab-bar__tabs"
        tabBarExtraContent={
          <Dropdown menu={{ items: tabActionsMenuItems }} trigger={['click']} placement="bottomRight">
            <span className="tab-bar__extra" title={t('tabs.closeAll')}>
              {t('tabs.more')} <DownOutlined />
            </span>
          </Dropdown>
        }
      />
    </div>
  )
}

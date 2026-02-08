import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTabStore } from '@/stores/tabStore'
import { getAddTabOptionsFromLocation } from '@/stores/tabStore'

export interface MultiOpenLinkProps {
  /** 目标 pathname */
  to: string
  /** 查询参数，会拼接到 to 后 */
  params?: Record<string, string>
  /** Tab 上显示的参数后缀，不传则从 params 解析 */
  queryLabel?: string
  children?: ReactNode
  className?: string
  style?: React.CSSProperties
}

/** 多开跳转：先 addTab 再 navigate，避免带参数多开时闪烁 */
export default function MultiOpenLink({
  to,
  params = {},
  queryLabel,
  children,
  className,
  style,
}: MultiOpenLinkProps) {
  const navigate = useNavigate()
  const addTab = useTabStore((s) => s.addTab)

  const search = Object.keys(params).length > 0 ? '?' + new URLSearchParams(params).toString() : ''
  const options = getAddTabOptionsFromLocation(to, search, {
    isMulti: true,
    ...(queryLabel != null ? { queryLabel } : {}),
  })

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    addTab(options)
    navigate(options.path)
  }

  return (
    <a
      href={options.path}
      onClick={handleClick}
      className={className}
      style={{ color: '#1677ff', cursor: 'pointer', ...style }}
    >
      {children}
    </a>
  )
}

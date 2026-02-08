import type { ComponentType } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import Layout from '@/components/Layout'
import { routeMetaList } from '@/config/routeMeta'

/** 按目录自动加载：pages/<folderPath>/index.tsx，folderPath 支持嵌套如 System/Manage */
const pageModules = import.meta.glob<{ default: ComponentType }>('@/pages/**/index.tsx')

function getLazy(folderPath: string) {
  const suffix = `${folderPath.replace(/\\/g, '/')}/index.tsx`
  const key = Object.keys(pageModules).find((k) =>
    k.replace(/\\/g, '/').endsWith(suffix)
  )
  const loader = key ? pageModules[key] : undefined
  if (!loader) return () => Promise.resolve({ Component: () => null })
  return () =>
    loader().then((mod) => ({ Component: (mod as { default: ComponentType }).default }))
}

/** 根据 routeMeta 与目录自动注册嵌套路由 */
export function createAppRouter() {
  const children = routeMetaList.map((entry) => {
    const lazy = getLazy(entry.folderPath)
    return entry.path === '/'
      ? { index: true as const, lazy }
      : { path: entry.path.slice(1), lazy }
  })

  return createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        ...children,
        { path: '*', element: <Navigate to="/" replace /> },
      ],
    },
  ])
}

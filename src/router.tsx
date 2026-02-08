import type { ComponentType } from 'react'
import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom'
import Layout from '@/components/Layout'
import { routeMetaList, type RouteMetaEntry } from '@/config/routeMeta'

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

/** 有 index 的懒加载页面；无 index 的父级只渲染 Outlet（内容区即 Layout 占位） */
export function createAppRouter() {
  const children = routeMetaList.map((entry: RouteMetaEntry) => {
    if (entry.path === '/') {
      return { index: true as const, lazy: getLazy(entry.folderPath) }
    }
    if (entry.hasIndex) {
      return { path: entry.path.slice(1), lazy: getLazy(entry.folderPath) }
    }
    return { path: entry.path.slice(1), element: <Outlet /> }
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

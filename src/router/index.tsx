import { lazy, Suspense, type JSX } from 'react'
import { createBrowserRouter } from 'react-router'
import { Spin } from 'antd'
import Main from '../components/Main'
import App from '../App'

// 懒加载路由工具函数
const lazyLoad = (SyncCom: React.LazyExoticComponent<() => JSX.Element>) => {
  return (
    <Suspense
      fallback={
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
            minHeight: 500,
          }}
        >
          <Spin size="large" />
        </div>
      }
    >
      <SyncCom />
    </Suspense>
  )
}

/** 路由配置 */
const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { path: 'login', element: lazyLoad(lazy(() => import('./../pages/Login'))) },
      {
        path: 'main',
        element: <Main />,
        children: [
          { path: 'user', element: lazyLoad(lazy(() => import('../pages/User'))) },
          { path: 'role', element: lazyLoad(lazy(() => import('../pages/Role'))) },
          { path: 'menu', element: lazyLoad(lazy(() => import('../pages/Menu'))) },
          { path: 'auth', element: lazyLoad(lazy(() => import('../pages/Auth'))) },
        ],
      },
    ],
  },
])

export default router

import { useEffect } from 'react'
import { Outlet } from 'react-router'
import { useNavigate } from 'react-router'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'

const App = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const res = localStorage.getItem('auth')
    console.log('🚀 ~ App.tsx:9 ~ App ~ res:', res)
    navigate(res ? '/main/user' : '/login')
  }, [navigate])
  return (
    <ConfigProvider theme={{ cssVar: true }} locale={zhCN}>
      <Outlet />
    </ConfigProvider>
  )
}

export default App

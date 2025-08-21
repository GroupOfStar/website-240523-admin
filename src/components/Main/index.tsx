import { useEffect, useMemo, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router'
import { Menu, Avatar, Layout, Dropdown, Modal, type MenuProps, Form, Input } from 'antd'
import type { MenuItemType } from 'antd/es/menu/interface'
import {
  TeamOutlined,
  LogoutOutlined,
  FormOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  MenuOutlined,
  UnlockOutlined,
  UserOutlined,
} from '@ant-design/icons'
import Logo from './../../assets/logo.png'
import styles from './index.module.less'

const menuItems: MenuProps['items'] = [
  {
    label: '用户管理',
    key: 'user',
    icon: <UserOutlined />,
  },
  {
    label: '角色管理',
    key: 'role',
    icon: <TeamOutlined />,
  },
  {
    label: '菜单管理',
    key: 'menu',
    icon: <MenuOutlined />,
  },
  {
    label: '权限管理',
    key: 'auth',
    icon: <UnlockOutlined />,
  },
]

function Main() {
  const navigate = useNavigate()
  const location = useLocation()

  const [collapsed, setCollapsed] = useState(window.innerWidth <= 1200)
  const [currentMenu, setCurrentMenu] = useState<string>('user')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [pwLoading, setPwLoading] = useState(false)
  const [form] = Form.useForm()

  useEffect(() => {
    const pathNameArr = location.pathname.split('/')
    setCurrentMenu(pathNameArr[pathNameArr.length - 1])
  }, [location])

  const dropdownItems: MenuProps['items'] = useMemo(
    () => [
      {
        key: 'updatePassword',
        label: '修改密码',
        icon: <FormOutlined />,
        onClick: (info) => {
          console.log('info :>> ', info)
          setIsModalOpen(true)
        },
      },
      {
        key: 'logout',
        label: '退出系统',
        icon: <LogoutOutlined />,
        onClick: (info) => {
          console.log('info :>> ', info)
          localStorage.clear()
          navigate('/login')
        },
      },
    ],
    [navigate]
  )

  /** 修改密码 */
  const onConfirmPass = (values: Record<string, string>) => {
    console.log('values :>> ', values)
    setPwLoading(true)
    // const url = '/framework-wechart/manager/updatePassword'
    // request
    //   .post(url, feilds)
    //   .then((res) => {
    //     const { status, statusText } = res.data
    //     if (status === 0) {
    //       message.success('密码修改成功!')
    //       onCancelPass()
    //       localStorage.clear()
    //       router.push('/')
    //     } else {
    //       message.error(statusText)
    //     }
    //   })
    //   .finally(() => {
    //     state.pwLoading = false
    //   })
  }

  // 切换菜单
  const onMenuChange: MenuItemType['onClick'] = (info) => {
    navigate(`/main/${info.key}`)
  }

  return (
    <Layout className={styles.layout_wrapper}>
      <Layout.Sider theme="dark" trigger={null} collapsible collapsed={collapsed} breakpoint="xl">
        <div className={styles.logo_wrapper} onClick={() => navigate('/main/user')}>
          <img className={styles.logo_img} src={Logo} />
          <h1 className={styles.logo_title}>XXX后台</h1>
        </div>
        <Menu theme="dark" mode="inline" items={menuItems} selectedKeys={[currentMenu]} onClick={onMenuChange}></Menu>
      </Layout.Sider>

      <Layout>
        <Layout.Header className={styles.header_wrapper}>
          <div className={styles.left_header} onClick={() => setCollapsed((preState) => !preState)}>
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </div>
          <div className={styles.right_header}>
            <Dropdown placement="bottomRight" menu={{ items: dropdownItems }}>
              <span className={styles.account_avatar}>
                <Avatar size="small" className={styles.right_header_avatar} icon={<UserOutlined />} />
                {/* <span>{store.state.userInfo.name}</span> */}
                <span>admin</span>
              </span>
            </Dropdown>
          </div>

          {/* 修改密码 */}
          <Modal
            title="修改密码"
            open={isModalOpen}
            maskClosable={false}
            keyboard={false}
            confirmLoading={pwLoading}
            onCancel={() => setIsModalOpen(false)}
            okButtonProps={{ autoFocus: true, htmlType: 'submit' }}
            destroyOnHidden
            modalRender={(dom) => (
              <Form
                form={form}
                labelCol={{ span: 4 }}
                wrapperCol={{ span: 20 }}
                clearOnDestroy
                onFinish={(values) => onConfirmPass(values)}
              >
                {dom}
              </Form>
            )}
          >
            <Form.Item name="oldPassword" label="旧密码" rules={[{ required: true, message: '不能为空' }]}>
              <Input.Password type="password" placeholder="请输入..." allowClear />
            </Form.Item>

            <Form.Item name="newPassword" label="新密码" rules={[{ required: true, message: '不能为空' }]}>
              <Input.Password placeholder="请输入..." allowClear />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              label="确认密码"
              validateTrigger="onBlur"
              rules={[
                { required: true, message: '不能为空' },
                {
                  validator: (_: object, value: string) => {
                    if (value === form.getFieldValue('newPassword')) {
                      return Promise.resolve()
                    } else {
                      return Promise.reject(new Error('两次输入的密码不一致'))
                    }
                  },
                },
              ]}
            >
              <Input.Password placeholder="请输入..." allowClear />
            </Form.Item>
          </Modal>
        </Layout.Header>

        <Layout.Content className={styles.main_wrapper}>
          <div className={styles.content}>
            <Outlet></Outlet>
          </div>
        </Layout.Content>

        <Layout.Footer className={styles.footer_wrapper}>
          <div className={styles.left_dsc}>
            &copy; 2024-2026 系统适用于Chrome浏览器
            {/* 版权所有 软通动力信息技术（集团）股份有限公司 系统适用于Chrome浏览器 */}
          </div>
          <div className={styles.right_dsc}>法律声明 | 隐私政策</div>
        </Layout.Footer>
      </Layout>
    </Layout>
  )
}

export default Main

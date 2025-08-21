import { Button, Form, Input, type FormProps } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router'
import Logo from './../../assets/logo.png'
import styles from './index.module.less'

type FieldType = {
  username?: string
  password?: string
}

const Login = () => {
  const navigate = useNavigate()

  const [form] = Form.useForm()

  const handleFinish: FormProps<FieldType>['onFinish'] = (values) => {
    console.log('🚀 ~ index.tsx:13 ~ handleFinish ~ values:', values)
    localStorage.setItem('auth', '12356')
    navigate('/main/user')
  }

  return (
    <div className={styles.page_wrapper}>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <img className={styles.logo_img} src={Logo} />
          <span className={styles.title_name}>XXXX</span>
        </div>

        <Form form={form} onFinish={handleFinish} wrapperCol={{ span: 24 }}>
          <Form.Item name="loginId" rules={[{ required: true, message: '用户名不能为空' }]}>
            <Input prefix={<UserOutlined />} size="large" placeholder="用户名" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: '密码不能为空' }]}>
            <Input.Password prefix={<LockOutlined />} type="password" size="large" placeholder="密码" />
          </Form.Item>

          <Form.Item label={null}>
            <Button size="large" block type="primary" htmlType="submit">
              登录
            </Button>
          </Form.Item>
        </Form>

        <div className={styles.footer}>
          <div className={styles.links}>
            <a>帮助</a>
            <a>隐私</a>
            <a>条款</a>
          </div>
          <div className={styles.copyright}>Copyright &copy; 2001-2021 版权所有</div>
        </div>
      </div>
    </div>
  )
}

export default Login

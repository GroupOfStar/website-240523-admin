import { Button, Col, Flex, Form, Input, Row, Space, Table, Tag } from 'antd'
import type { TableProps } from 'antd'
import { SearchOutlined, UndoOutlined } from '@ant-design/icons'

interface DataType {
  key: string
  name: string
  age: number
  address: string
  tags: string[]
}

const columns: TableProps<DataType>['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    render: (text) => <a>{text}</a>,
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
  },
  {
    title: 'Tags',
    key: 'tags',
    dataIndex: 'tags',
    render: (_, { tags }) => (
      <>
        {tags.map((tag) => {
          let color = tag.length > 5 ? 'geekblue' : 'green'
          if (tag === 'loser') {
            color = 'volcano'
          }
          return (
            <Tag color={color} key={tag}>
              {tag.toUpperCase()}
            </Tag>
          )
        })}
      </>
    ),
  },
  {
    title: 'Action',
    key: 'action',
    render: (_, record) => (
      <Space size="middle">
        <a>Invite {record.name}</a>
        <a>Delete</a>
      </Space>
    ),
  },
]

const data: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    tags: ['nice', 'developer'],
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    tags: ['loser'],
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
    tags: ['cool', 'teacher'],
  },
]

const User = () => {
  const onSearch = (values: Record<string, string>) => {
    console.log('values :>> ', values)
  }

  return (
    <Flex gap="middle" vertical>
      <Form onFinish={onSearch}>
        <Row gutter={24}>
          <Col span={8}>
            <Form.Item name="oldPassword" label="旧密码">
              <Input.Password type="password" placeholder="请输入..." allowClear />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item name="newPassword" label="新密码">
              <Input.Password placeholder="请输入..." allowClear />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item>
              <Space>
                <Button type="primary" htmlType="submit">
                  <SearchOutlined />
                  搜索
                </Button>
                <Button htmlType="reset">
                  <UndoOutlined />
                  重置
                </Button>
              </Space>
            </Form.Item>
          </Col>
        </Row>
      </Form>

      <Table<DataType> columns={columns} dataSource={data} />
    </Flex>
  )
}

export default User

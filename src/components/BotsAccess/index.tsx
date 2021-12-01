import { Checkbox, Form, Input, Modal, Popconfirm, Space, Table, Typography } from 'antd'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { IState } from '../../models/state'
import { CheckOutlined, CloseOutlined } from '@ant-design/icons'
import { ws } from '../../functions/ws'
import { ActionCreators } from 'mondvision-common'
import { Button } from '../../styles/modules/button'
import { v4 as uuid } from 'uuid'

const BotsAccess: React.FC = () => {
	interface IUserList {
		key: string,
		userId: string,
		botId: string,
		name: string,
		email: string,
		allowChanges: boolean
	}

	const { user } = useSelector((state: IState) => state)
	const [isModalVisible, setIsModalVisible] = useState(false)
	const [botModal, setbotModal] = useState('')

	const dataUp: IUserList[] = []		
	if (user) {
		for (const b of user.bots) {
			if (b.users) {
				for (const u of b.users) {
					dataUp.push({
						key: u.userId,
						userId: u.userId,
						botId: b.botId,
						name: u.name,
						email: u.email,
						allowChanges: u.allowChanges
					})
				}
			}
		}
	}
	const [data, setData] = useState(dataUp)

	const botsTable: { key: string; botId: string }[] | undefined = []
	if (user) {
		for (const b of user.bots) {
			if (b.ownerUserId === user.userId) {
				botsTable.push({
					key: b.botId,
					botId: b.botId,
				})
			}
		}
	}
	const [expKeys, setExpKeys] = useState([] as string[])
	
	const columns = [
		{ title: 'Name', dataIndex: 'botId', key: 'botId' }
	]

	const handleDelete = (key: string, botId:string) => {
		ws.send(ActionCreators.User.changeAccessUserBot('delete', key, botId))
		setData(data.filter(item => item.botId !== botId || item.userId !== key))
	}

	function handleAdd(values: any): void {
		ws.send(ActionCreators.User.addAccessUserBot(botModal, values.email, values.allowChanges))
		setIsModalVisible(false)
	}

	const changeAllowFlag = (action: string, key: string, botId: string) => {
		ws.send(ActionCreators.User.changeAccessUserBot(action, key, botId))
		let newData = data
		for (const d of newData) {
			if (d.botId === botId && d.userId === key) {
				if (action === 'enable') {
					d.allowChanges = true
				}
				if (action === 'disable') {
					d.allowChanges = false
				}
			}
		}
		setData(newData)
		const expBkp = expKeys
		setExpKeys([])
		setExpKeys(botsTable && botsTable.map(i => i.key).filter(i => expBkp.includes(i)))
	}

	const OpenModal = (botId: string): void => {
		setbotModal(botId)
		setIsModalVisible(true)
	}

	const AddUserForm: React.FC = () => {
		const [form] = Form.useForm()
		return (
			<Modal
				title={'Add User in '+botModal}
				visible={isModalVisible}
				okText="Add"
				cancelText="Cancel"
				onOk={() => {
					form
					.validateFields()
					.then(values => {
						form.resetFields()
						handleAdd(values)
					})
				}}
				onCancel={() => setIsModalVisible(false)}
			>
				<Form form={form} layout='vertical' id={uuid()} initialValues={{ email: '' }}>
					<Form.Item name='email' label='E-mail' rules={[{type: 'email', message: 'The input is not valid E-mail!'},{required: true, message: 'Please input your E-mail!'}]} >
						<Input style={{ width: 350 }} id={uuid()} />
					</Form.Item>
					<Form.Item name='allowChanges' id={uuid()} valuePropName='checked' >
						<Checkbox id={uuid()}>Allow Changes?</Checkbox>
					</Form.Item>
				</Form>
			</Modal>
		)
	}

	const expandedRowRender = (record: any) => {

		const columnsSub = [
			{ title: 'Name', dataIndex: 'name', key: 'name', width: '35%', editable: true, },
			{ title: 'Email', dataIndex: 'email', key: 'email', width: '50%', editable: true, },
			{
				title: 'Allow Changes',
				dataIndex: 'allowChanges',
				key: 'allowChanges',
				width: '15%',
				editable: true,
				render: (tag: boolean, record: IUserList) => (
					tag ?
						<Space size="middle">
							<CheckOutlined /> 
							<Typography.Link onClick={() => changeAllowFlag('disable', record.key, record.botId)}>
								Disable
							</Typography.Link>
						</Space>
						:
						<Space size="middle">
							<CloseOutlined /> 
							<Typography.Link onClick={() => changeAllowFlag('enable', record.key, record.botId)}>
								Enable
							</Typography.Link>
						</Space>
				)
			},
			{
				title: 'Action',
				dataIndex: 'operation',
				key: 'operation',
				render: (_: any, record: IUserList) => (
					<Space size="middle">
						<Popconfirm title="Sure to remove access?" onConfirm={() => handleDelete(record.key, record.botId)}>
							<a>Remove Access</a>
						</Popconfirm>
					</Space>
				)
			}
		]
		
		return (
			<>
				<Table
					columns={columnsSub}
					dataSource={data.filter(item => item.botId === record.botId && item.userId !== user?.userId)}
					pagination={false} />
				<Button onClick={() => OpenModal(record.botId)} >
					Add an user
				</Button>
				<AddUserForm />
			</>
		)
	}

	return (
		<>
			<Table
				className='components-table-demo-nested'
				expandable={{ expandedRowRender }}
				expandedRowKeys={expKeys}
				onExpand={(b, r) => {
					const newExp: any = b ? [...expKeys, r.key] : expKeys.filter((i: string) => i !== r.key)
					setExpKeys(newExp)
				}}
				columns={columns}
				dataSource={botsTable}
				pagination={false}
			/>
		</>
	)
}

export default BotsAccess

import React, { useState } from 'react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useSelector } from 'react-redux'
import { CancelButton, Title } from './../../styles/layouts/components/Dashboard/OpenOrders'
import { Table, Tag, Space, Modal, Form, Input } from 'antd'
import { IState } from '../../models/state'
import { ws } from '../../functions/ws'
import { ActionCreators } from 'mondvision-common'

const { Column } = Table

const OpenOrders: React.FC = () => {
	const { botData, user } = useSelector((state: IState) => state)

	const [idSelected, setId] = useState('')
	const [isModalVisible, setIsModalVisible] = useState(false)

	const showModal = (id: string) => {
		setId(id)
		setIsModalVisible(true)
	}

	const ordersOpen = botData?.orders.filter((i) => {
		return i.exchangeStatus === 'open'
	})

	const orders = ordersOpen?.map((i) => {
		const date = `${i.createdAt?.toString()}`

		return {
			key: i.orderId,
			exchangeName: i.exchangeName,
			symbol: i.symbol,
			side: i.side,
			amount: i.amount,
			type: i.type,
			price: i.price,
			status: [i.exchangeStatus],
			date: format(new Date(date), 'Pp', { locale: ptBR }),
			strategy: i.strategy,
			id: i.exchangeOrderId,
		}
	})

	const orderCancel = (id: string, token: string) => {
		ws.send(ActionCreators.Order.cancel(id, token))
		setId('')
		setIsModalVisible(false)
	}

	const [form] = Form.useForm()

	return (
		<>
			<Table dataSource={orders}>
				<Column title='Exchange' dataIndex='exchangeName' key='exchangeName' />
				<Column title='Market' dataIndex='symbol' key='symbol' />
				<Column title='Side' dataIndex='side' key='side' />
				<Column title='Type' dataIndex='type' key='type' />
				<Column title='Amount' dataIndex='amount' key='amount' />
				<Column title='Price' dataIndex='price' key='price' />
				<Column title='Strategy' dataIndex='strategy' key='strategy' />
				<Column
					title='Status'
					dataIndex='status'
					key='status'
					render={(tags) => (
						<>
							{tags.map((tag: any) => {
								let color = 'geekblue'
								if (tag === 'canceling') {
									color = 'volcano'
								} else if (tag === 'canceled') {
									color = 'volcano'
								} else if (tag === 'open') {
									color = 'green'
								} else if (tag === 'closed') {
									color = 'volcano'
								}
								return (
									<Tag color={color} key={tag}>
										{tag.toUpperCase()}
									</Tag>
								)
							})}
						</>
					)}
				/>
				<Column title='Date' dataIndex='date' key='date' />
				<Column
					title='Action'
					key='action'
					render={(text, record: any) => (
						<>
							<Space size='middle'>
								<CancelButton type='button' onClick={() => showModal(record?.key)}>
									Cancel
								</CancelButton>
							</Space>
						</>
					)}
				/>
			</Table>
			<Modal title='Cancel Order'
				visible={isModalVisible}
				okText='Cancel Order'
				cancelText='Return'
				onOk={() => {
					form
					.validateFields()
					.then(values => {
						form.resetFields()
						orderCancel(idSelected, values.token)
					})
				}}
				onCancel={() => setIsModalVisible(false)}
			>
				{user?.authEnabled ? (
					<>
						<Form form={form} layout='vertical' initialValues={{ token: '' }}>
							<Form.Item name='token' label='Token' rules={[{ required: true, message: 'Please input token!' },]}>
								<Input />
							</Form.Item>
						</Form>
					</>
				) : (
					<>
						<Title>Enable 2FA</Title>
					</>
				)}
			</Modal>
		</>
	)
}

export default OpenOrders

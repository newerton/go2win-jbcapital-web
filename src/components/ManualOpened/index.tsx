import React from 'react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useSelector } from 'react-redux'
import { Table, Tag } from 'antd'
import { IState } from '../../models/state'

const { Column } = Table

const ManualOpened: React.FC = () => {
	const { botData } = useSelector((state: IState) => state)

	const ordersOpen = botData?.orders.filter((i) => {
		return i.exchangeStatus === 'open' && i.strategy === 'manual'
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
			id: i.exchangeOrderId,
		}
	})

	return (
		<>
			<Table dataSource={orders}>
				<Column title='Exchange' dataIndex='exchangeName' key='exchangeName' />
				<Column title='Market' dataIndex='symbol' key='symbol' />
				<Column title='Side' dataIndex='side' key='side' />
				<Column title='Type' dataIndex='type' key='type' />
				<Column title='Amount' dataIndex='amount' key='amount' />
				<Column title='Price' dataIndex='price' key='price' />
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
			</Table>
		</>
	)
}

export default ManualOpened

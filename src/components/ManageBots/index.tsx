import { Modal, Space, Table, Switch } from 'antd'
import { PlansContainer, PlansIcon, PlansItem, PlansList, PlansListItem, PlansValue } from '../../styles/layouts/plans'
import Column from 'antd/lib/table/Column'
import { Container } from './../../styles/layouts/components/Dashboard/Bots'
import { Container as ContainerBoot } from 'react-bootstrap'
import { ContainerMain } from '../../styles/modules/main'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { IState } from '../../models/state'
import { ws } from '../../functions/ws'
import { ActionCreators } from 'mondvision-common'
import { ButtonGreen, ButtonRed } from '../../styles/modules/button'
import { PBold } from '../../styles/modules/p'

import iconShared from './../../assets/img/sharedServer.png'
import iconDedicated from './../../assets/img/dedicatedServer.png'
import { toast } from 'react-toastify'

const ManageBots: React.FC = () => {
	const { user } = useSelector((state: IState) => state)
	const [isModalVisible, setIsModalVisible] = useState(false)
	const [isDedicated, setIsDedicated] = useState(false)
	const [isShared, setIsShared] = useState(false)

	const cancelSubscription = (botId:string) => {
		ws.send(ActionCreators.User.subscription('Cancel Subscription', user!.userId, botId))
	}

	function handleAdd(): void {
		if (!isDedicated && !isShared) {
			toast.error('Select one product!', {
				position: 'top-right',
				autoClose: 5000,
				hideProgressBar: false,
				closeOnClick: true,
				pauseOnHover: true,
				draggable: true,
				progress: undefined,
			})
			return
		}
		ws.send(ActionCreators.User.subscription('New subscription /// Dedicated: ' + isDedicated +
		' /// Shared: ' + isShared, user!.userId, ''))
		setIsModalVisible(false)
		setIsDedicated(false)
		setIsShared(false)
	}

	function dedicated(e: any): void {
		console.log(isModalVisible)
		if (e && isShared) {
			setIsShared(false)
		}
		setIsDedicated(e)
		console.log(isModalVisible)
	}

	function shared(e: any): void {
		if (e && isDedicated) {
			setIsDedicated(false)
		}
		setIsShared(e)
	}

	const PlanBots: React.FC = () => {

		return (
			<>
				<ContainerMain id='plans'>
					<ContainerBoot>
						<PlansContainer>
							<PlansItem>
								<PlansIcon>
									<img src={iconDedicated} alt='Dedicated' />
								</PlansIcon>
								<h1>Dedicated</h1>
								<PlansValue>
									<h2>0.01 BTC</h2>
									<h3>/mo</h3>
								</PlansValue>
								<PlansList>
									<PlansListItem on={true}>Exclusive Cloud Server</PlansListItem>
									<PlansListItem on={true}>dedicated for your</PlansListItem>
									<PlansListItem on={true}>tradings and monitoring.</PlansListItem>
									<PlansListItem on={true}>The best performance.</PlansListItem>
								</PlansList>
								<Switch defaultChecked={false} checked={isDedicated} onChange={(e) => dedicated(e)} />
							</PlansItem>
							<PlansItem>
								<PlansIcon>
									<img src={iconShared} alt='Shared' />
								</PlansIcon>
								<h1>Shared</h1>
								<PlansValue>
									<h2>0.005 BTC</h2>
									<h3>/mon</h3>
								</PlansValue>
								<PlansList>
									<PlansListItem on={true}>Up to 10 users sharing</PlansListItem>
									<PlansListItem on={true}>same cloud server for</PlansListItem>
									<PlansListItem on={true}>tradings and monitoring.</PlansListItem>
									<PlansListItem on={true}>Good performance.</PlansListItem>
								</PlansList>
								<Switch defaultChecked={false} checked={isShared} onChange={(e) => shared(e)} />
							</PlansItem>
						</PlansContainer>
					</ContainerBoot>
				</ContainerMain>
			</>
		)
	}

	const SubBot: React.FC = () => {
		return (
			<Modal
				title='Subscribe for a new Bot'
				visible={isModalVisible}
				centered
				width={800}
				okText="Subscribe"
				cancelText="Return"
				onOk={() => handleAdd()}
				onCancel={() => setIsModalVisible(false)}
			>
				<PlanBots />
			</Modal>
		)
	}

	return (
		<>
			<Container style={{ width: '100%' }}>
				<PBold>
					Run different strategies in a dedicated server just for you.
				</PBold>
				<ButtonGreen onClick={() => setIsModalVisible(true)}>
					Allocate a New Bot
				</ButtonGreen>
				<br />
				<br />
				<Table dataSource={user!.bots.filter(i => i.ownerUserId === user!.userId)}>
					<Column title='Name' dataIndex='botId' key='botId' width= '60%'/>
					<Column
						title='Cancel Subscription'
						width= '40%'
						dataIndex='cancelSubscription'
						key='cancelSubscription'
						render={(text, record: any) => (
							<Space size='middle'>
								<ButtonRed onClick={() => cancelSubscription(record.botId)}>
									Cancel Subscription
								</ButtonRed>
							</Space>
						)}
					/>
				</Table>
			<SubBot />
			</Container>
		</>
	)
}

export default ManageBots

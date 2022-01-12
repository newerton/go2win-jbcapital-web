import { ActionCreators, IStrategy } from 'jbcapital-common'
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { FormattedMessage } from 'react-intl'
import FooterDashboard from '../../../components/FooterDashboard'
import { ws } from '../../../functions/ws'
import { IState } from '../../../models/state'
import { Form, Space, Switch, Table, Tag } from 'antd'
import Column from 'antd/lib/table/Column'
import { v4 as uuid } from 'uuid'
import { Redirect } from 'react-router'

const Strategies: React.FC = () => {

	const { user } = useSelector((state: IState) => state)

	useEffect(() => {
	}, [user])

	if (!user) {
		return <Redirect to='/login' />
	}

	const onToggleStr = ({ strategyName }: { strategyName: string }): void => {

		let status = false

		for (const str of user.strategies) {
			if (str.name === strategyName) {
				status = !str.active
			}
		}
		
		const strategyUpdated: Partial<IStrategy> = {
			name: strategyName,
			active: status
		}
		ws.send(ActionCreators.Bot.updateStrategy(strategyUpdated))
	}
	
	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Strategies' /></h4>
								<div className='page-title-right'>
									{/* <ol className='breadcrumb m-0'>
										<li className='breadcrumb-item active'>Depositar Crédito</li>
									</ol> */}
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-12'>
											<Table dataSource={user.strategies}>
												<Column title={<FormattedMessage id='Name' />} dataIndex='name' key='name' />
												<Column
													title={<FormattedMessage id='Status' />}
													dataIndex='active'
													key='status'
													render={(tag: boolean) => {
														let color = ''
														if (!tag) {
															color = 'volcano'
														} else {
															color = 'green'
														}
														return (
															<Tag color={color} key={uuid()}>
																{tag ? <FormattedMessage id='Active' /> : <FormattedMessage id='Inactive' />}
															</Tag>
														)
													}}
												/>
												<Column
													title={<FormattedMessage id='OnOff' />}
													dataIndex='action'
													key='action'
													render={(text, record: any) => (
														<Space size='middle'>
															<div>
																<Switch
																	defaultChecked={record.active}
																	checked={record.active}
																	onChange={(e) => (e ? onToggleStr({ strategyName: record.name }) : onToggleStr({ strategyName: record.name }))}
																/>
															</div>
														</Space>
													)}
												/>
											</Table>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className='d-none d-block d-lg-none mt-5'>
						<div className='row'>
							<div className='col'>
								<FooterDashboard />
							</div>
						</div>
					</div>
				</div>
				<div className='d-none d-lg-block'>
					<FooterDashboard />
				</div>
			</div>
		</>
	)
}

export default Strategies
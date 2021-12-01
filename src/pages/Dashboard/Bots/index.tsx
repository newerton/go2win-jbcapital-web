import React from 'react'
import { Space, Switch, Table, Tag } from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import { IState } from '../../../models/state'
import { ws } from '../../../functions/ws'
import { FormattedMessage } from 'react-intl'
import { ActionCreators } from 'mondvision-common'
import RightBar from '../../../components/DRightbar'
import FooterDashboard from '../../../components/FooterDashboard'
import { v4 as uuid } from 'uuid'
import Column from 'antd/lib/table/Column'

const Bots: React.FC = () => {
	const { user, botSelected } = useSelector((state: IState) => state)

	const dispatch = useDispatch()

	const onToggleBotManage = (botId: string) => {
		for (const b of user!.bots) {
			if (b.botId === botId) {
				dispatch({ type: 'exchanges.Change', exchangesSelected: b.exchanges })
				dispatch({ type: 'cryptocurrencies.Change', cryptocurrenciesSelected: b.cryptocurrencies })
				dispatch({ type: 'bot.Change', bot: b })
			}
		}
		ws.send(ActionCreators.Server.getBotAllData(botId))
		dispatch({ type: 'botSelected.Change', botSelected: botId })
	}

	const activeBot = (botId: string) => {

		let active = false

		for (const b of user!.bots) {
			if (b.botId === botId) {
				active = !b.active
				b.active = active
			}
		}
		ws.send(ActionCreators.Bot.updateConfig({botId, active}))
	}

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Bots' /></h4>
								<div className='page-title-right'>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-9'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-12 text-center'>
											<div className='card'>
												<div className='card-body'>
													<div className='timeline-count mt-2'>
														<div className='row'>
															<div className='table-responsive mt-0'>
																{/* <table className='table table-centered mb-0'>
																	<thead>
																		<tr className='text-dark'>
																			<th scope='col'>Name</th>
																			<th scope='col'>Status</th>
																			<th scope='col'>On / Off</th>
																			<th scope='col'>Select Bot to Manage</th>
																		</tr>
																	</thead>
																	{user?.bots ?
																		user.bots.map((bot) => {
																			return (
																				<tbody>
																					<tr>
																						<td>{bot.botId}</td>
																						<td>{bot.active ?
																									<Tag color={'green'} key={uuid()}>Running</Tag>
																									: <Tag color={'volcano'} key={uuid()}>Stopped</Tag>
																								}</td>
																						<td><Switch
																									defaultChecked={bot.active}
																									checked={bot.active}
																									onChange={(e) => (e ? onToggleBot(bot.botId) : onToggleBot(bot.botId))}
																								/></td>
																						<td><Switch
																									defaultChecked={botSelected === bot.botId ? true : false}
																									checked={botSelected === bot.botId ? true : false}
																									onChange={(e) => (e ? onToggleBotManage(bot.botId) : null)}
																								/></td>
																					</tr>
																				</tbody>
																			)
																		})
																		: <tr></tr>
																	}
																</table> */}
																<Table dataSource={user!.bots}>
																	<Column title={<FormattedMessage id=' Name' />} dataIndex='botId' key='botId' />
																	<Column
																		title={<FormattedMessage id=' Status' />}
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
																					{tag ? < FormattedMessage id='Running' /> : < FormattedMessage id='Stopped' />}
																				</Tag>
																			)
																		}}
																	/>
																	<Column
																		title={<FormattedMessage id='OnOff' />}
																		dataIndex='active'
																		key='active'
																		render={(text, record: any) => (
																			<Space size='middle'>
																				<div>
																					<Switch
																						defaultChecked={record.active}
																						checked={record.active}
																						onChange={(e) => (e ? activeBot(record.botId) : activeBot(record.botId))}
																					/>
																				</div>
																			</Space>
																		)}
																	/>
																	<Column
																		title={<FormattedMessage id='SelectBottoManage' />}
																		dataIndex='action'
																		key='action'
																		render={(text, record: any) => (
																			<Space size='middle'>
																				<div>
																					<Switch
																						defaultChecked={botSelected === record.botId ? true : false}
																						checked={botSelected === record.botId ? true : false}
																						onChange={(e) => (e ? onToggleBotManage(record.botId) : null)}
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
									</div>
								</div>
							</div>
						</div>
						<RightBar />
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

export default Bots

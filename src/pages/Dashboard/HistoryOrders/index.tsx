import React from 'react'
import { Table, Tag } from 'antd'
import { useSelector } from 'react-redux'
import { FormattedMessage } from 'react-intl'
import { Redirect } from 'react-router'
import { IState } from '../../../models/state'
import FooterDashboard from '../../../components/FooterDashboard'

const { Column } = Table

const HistoryOrders: React.FC = () => {

	const { botData, botSelected, locale } = useSelector((state: IState) => state)

	if (!botSelected) {
		return <Redirect to='/dashboard/bots' />
	}

	const ordersClosed = botData?.orders.filter(i => i.exchangeStatus === 'closed' || i.exchangeStatus === 'canceled')
	
	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='ClosedOrders' /></h4>
								<div className='page-title-right'>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-12'>
											<div className='card'>
												<div className='card-body'>
													<div className='timeline-count mt-2'>
														<div className='row'>
															<div className='table-responsive mt-0'>
																<Table dataSource={ordersClosed}>
																	<Column title={<FormattedMessage id='Exchange' />} dataIndex='exchangeName' key='exchangeName' />
																	<Column title={<FormattedMessage id='Market' />} dataIndex='symbol' key='symbol' />
																	<Column title={<FormattedMessage id='Side' />} dataIndex='side' key='side' />
																	<Column title={<FormattedMessage id='Type' />} dataIndex='type' key='type' />
																	<Column title={<FormattedMessage id='Amount' />} dataIndex='amount' key='amount' />
																	<Column title={<FormattedMessage id='Price' />} dataIndex='price' key='price' />
																	<Column title={<FormattedMessage id='Strategy' />} dataIndex='strategy' key='strategy' />
																	<Column
																		title={<FormattedMessage id='Status' />}
																		dataIndex='exchangeStatus'
																		key='exchangeStatus'
																		render={(text, record: any) => record.exchangeStatus === 'open' ?
																			<Tag color={'green'} key={record.exchangeStatus}>{record.exchangeStatus.toUpperCase()}</Tag>
																			: <Tag color={'volcano'} key={record.exchangeStatus}>{record.exchangeStatus.toUpperCase()}</Tag>
																		}
																	/>
																	<Column title={<FormattedMessage id='Date' />} dataIndex='createdAt' key='createdAt'
																		render={(text, record: any) => new Date(record.createdAt!).toLocaleString(locale)}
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

export default HistoryOrders

import React, { useState } from 'react'
import { Button, Form, Input, Table, Tag } from 'antd'
import { useSelector } from 'react-redux'
import { Redirect } from 'react-router'
import { FormattedMessage } from 'react-intl'
import { IState } from '../../../models/state'
import FooterDashboard from '../../../components/FooterDashboard'
import { Container } from '../../../styles/modules/form'
import { ws } from '../../../functions/ws'
import { ActionCreators } from 'mondvision-common'

const { Column } = Table

const OpenOrders: React.FC = () => {

	const { botData, botSelected, locale, user } = useSelector((state: IState) => state)

	const [idSelected, setId] = useState('')

	if (!botSelected) {
		return <Redirect to='/dashboard/bots' />
	}

	const ordersOpen = botData?.orders.filter(i => i.exchangeStatus === 'open')

	const orderCancel = (values: any) => {
		ws.send(ActionCreators.Order.cancel(idSelected, values.token))
		setId('')
	}

	const [form] = Form.useForm()
	
	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='OpenOrders' /></h4>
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
											{idSelected === '' ?
												<div className='card'>
													<div className='card-body'>
														<div className='timeline-count mt-2'>
															<div className='row'>
																<div className='table-responsive mt-0'>
																	<Table dataSource={ordersOpen}>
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
																		<Column
																			title={<FormattedMessage id='Action' />}
																			key='action'
																			render={(text, record: any) => (
																				<>
																					<Container>
																						<Button onClick={() => setId(record.orderId)} className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonRegister' htmlType='submit'>
																							{<FormattedMessage id='Cancel' />}
																						</Button>
																					</Container>
																				</>
																			)}
																		/>
																	</Table>
																</div>
															</div>
														</div>
													</div>
												</div>
												: <div className='card'>
														<div className='card-body'>
														{user?.authEnabled ?
															<Form
																layout='horizontal'
																form={form}
																onFinish={orderCancel}
																initialValues={{ token: '' }}
																className='form-horizontal'>
																<Form.Item name='token' label={<FormattedMessage id='Token' />} rules={[{ required: true, message: <FormattedMessage id='ErrorToken' /> }]}>
																	<Input />
																</Form.Item>
																<Form.Item>
																	<Container>
																		<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonRegister' htmlType='submit'>
																			<FormattedMessage id='CancelOrder' />
																		</Button>
																	</Container>
																</Form.Item>
															</Form>
															: <h4 className='card-title mb-4 font-size-20'>
																<FormattedMessage id='Enable2FA' />
																</h4>
														}
													</div>
												</div>
											}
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

export default OpenOrders

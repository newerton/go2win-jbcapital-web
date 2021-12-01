import React, { useState } from 'react'
import { Table } from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import { IState } from '../../../models/state'
import { FormattedMessage } from 'react-intl'
import Column from 'antd/lib/table/Column'
import { Button, Form, Input } from 'antd'
import { Container } from '../../../styles/modules/form'
import FooterDashboard from '../../../components/FooterDashboard'
import { ws } from '../../../functions/ws'
import { ActionCreators, AdminActionTypes } from 'mondvision-common'

const UsersAdmin: React.FC = () => {

	const { locale, admin } = useSelector((state: IState) => state)

	const [userSelected, setUserSelected] = useState('')

	const dispatch = useDispatch()

	const selectUser = (email: string): void => {
		ws.send(ActionCreators.Admin.requestUserDetails(email))
		setUserSelected(email)
	}

	const cleanUser = (): void => {
		dispatch({ type: AdminActionTypes.ResponseUserDetails, userDetails: null })
		setUserSelected('')
	}

	const accessUser = (email: string): void => {
		ws.send(ActionCreators.Admin.requestAccessAsUser(email))
	}

	const [form] = Form.useForm()

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Finances' /></h4>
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
										{userSelected === '' ?
											<div className='col-12'>
												<div className='card'>
													<div className='card-body'>
														<div className='timeline-count mt-2'>
															<div className='row'>
																<div className='table-responsive mt-0'>
																	<Table dataSource={admin?.users}>
																		<Column title={<FormattedMessage id='PaymentDate' />} dataIndex='' key='' />
																		<Column title={<FormattedMessage id='PayedAt' />} dataIndex='' key='' />
																		<Column title={<FormattedMessage id='Account' />} dataIndex='' key='' />
																		<Column title={<FormattedMessage id='IncomeExpenseType' />} dataIndex='' key='' />
																		<Column title={<FormattedMessage id='Key' />} dataIndex='' key='' />
																		<Column title={<FormattedMessage id='Group' />} dataIndex='' key='' />
																		<Column title={<FormattedMessage id='FixedVariable' />} dataIndex='' key='' />
																		<Column title={<FormattedMessage id='TypeOfPayment' />} dataIndex='' key='' />
																		<Column title={<FormattedMessage id='ValueRS' />} dataIndex='' key='' />
																		<Column title={<FormattedMessage id='PayedBy' />} dataIndex='' key='' />
																		<Column title={<FormattedMessage id='Status' />} dataIndex='' key='' />
																		<Column
																			title={< FormattedMessage id='Details' />}
																			dataIndex='keys'
																			key='keys'
																			render={(text, record: any) => (
																				<button type='button' onClick={() => selectUser(record.email)} className='btn header-item noti-icon waves-effect'>
																					<i className='text-dark mdi mdi-information m-0' style={{ fontSize: '30px' }}></i>
																				</button>
																			)}
																		/>
																	</Table>
																</div>
															</div>
														</div>
													</div>
												</div>
											</div>
											: <div className='col-12'>
												{admin?.userDetails ?
													<div className='row'>
														<div className='col-xl-4'>
															<h6>< FormattedMessage id='Name' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.name}</p>
															<h6>< FormattedMessage id='Email' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.email}</p>
															<h6>< FormattedMessage id='Phone' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.phone}</p>
															<h6>< FormattedMessage id='RegistrationDate' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.createdAt?.toLocaleString(locale)}</p>
															<h6>< FormattedMessage id='ActivationDate' /></h6>
															{admin.userDetails.payedAt ?
																<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.payedAt?.toLocaleString(locale)}</p>
																: <p className='text-muted font-weight-medium mt-1 mb-5'></p>
															}
														</div>
														<div className='col-xl-4'>
															<h6>< FormattedMessage id='PendingPayment' /></h6>
															{admin.userDetails.pendingPayment ?
																<p className='text-muted font-weight-medium mt-1 mb-5'>< FormattedMessage id='Yes' /></p>
																: <p className='text-muted font-weight-medium mt-1 mb-5'>< FormattedMessage id='No' /></p>
															}
															<h6>< FormattedMessage id='WalletTRX' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.addressTRX}</p>
															<h6>< FormattedMessage id='ApproximateBalanceEXC' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.amountExchanges}</p>
															<h6>< FormattedMessage id='Credits' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.balance}</p>
														</div>
														<div className='col-xl-3'>
															<h6>< FormattedMessage id='BotId' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.botId}</p>
															<h6>< FormattedMessage id='Profit' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.profit}</p>
														</div>
														<div className='col-xl-1'>
															<button type='button' onClick={() => cleanUser()} className='btn header-item noti-icon waves-effect'>
																<i className='text-dark mdi mdi-arrow-left m-0' style={{ fontSize: '30px' }}></i>
															</button>
															<div className='row'>
																<div className='col-md-12 col-xl-12'>
																	<div className='card'>
																		<div className='card-body'>
																			<h2><FormattedMessage id='Payments' /></h2>
																			<Container>
																				<Form
																					layout='vertical'
																					form={form}
																					onFinish={accessUser}
																					initialValues={{ email: '' }}
																					requiredMark={false}>
																					<Form.Item className='form-group' name='email' label={<FormattedMessage id='Email' />} rules={[{ required: true },]}>
																						<Input />
																					</Form.Item>
																					<Form.Item>
																						<Container>
																							<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttonTempAccess' htmlType='submit'>
																								<FormattedMessage id='PaymentDone' />
																							</Button>
																						</Container>
																					</Form.Item>
																				</Form>
																			</Container>
																		</div>
																	</div>
																</div>
															</div>
														</div>
													</div>
													: <div></div>
												}
											</div>
										}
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

export default UsersAdmin
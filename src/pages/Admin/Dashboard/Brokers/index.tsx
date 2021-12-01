import React, { useState } from 'react'
import { Table } from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import { IState } from '../../../../models/state'
import Column from 'antd/lib/table/Column'
import FooterDashboard from '../../../../components/FooterDashboard'
import { ws } from '../../../../functions/ws'
import { ActionCreators, AdminActionTypes } from 'mondvision-common'
import { FormattedMessage } from 'react-intl'

const BrokersAdmin: React.FC = () => {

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
		ws.send(ActionCreators.Admin.requestAccessAsBroker(email))
	}

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Users' /></h4>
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
																	<Table dataSource={admin?.users.filter(u => u.role === 'broker')}>
																		<Column title={<FormattedMessage id='Name' />} dataIndex='name' key='name' />
																		<Column title={<FormattedMessage id='BotId' />} dataIndex='botId' key='botId' />
																		<Column title={<FormattedMessage id='Email' />} dataIndex='email' key='email' />
																		<Column title={<FormattedMessage id='Phone' />} dataIndex='phone' key='phone' />
																		<Column title={<FormattedMessage id='PendingPayment' />} dataIndex='pendingPayment' key='pendingPayment' render={(flag: boolean) => {
																			if (flag) {
																				return <FormattedMessage id = 'Yes' />
																			} else {
																				return <FormattedMessage id='No' />
																			}
																		}} />
																		<Column
																			title={<FormattedMessage id='Details' />}
																			dataIndex='keys'
																			key='keys'
																			render={(text, record: any) => (
																				<button type='button' onClick={() => selectUser(record.email)} className='btn header-item noti-icon waves-effect'>
																					<i className='text-dark mdi mdi-information m-0' style={{ fontSize: '30px' }}></i>
																				</button>
																			)}
																		/>
																		<Column
																			title={<FormattedMessage id='Access' />}
																			dataIndex='keys'
																			key='keys'
																			render={(text, record: any) => (
																				<button type='button' onClick={() => accessUser(record.email)} className='btn header-item noti-icon waves-effect'>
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
															<h6><FormattedMessage id='Name' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.name}</p>
															<h6><FormattedMessage id='Email' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.email}</p>
															<h6><FormattedMessage id='Phone' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.phone}</p>
															<h6><FormattedMessage id='RegistrationDate' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.createdAt?.toLocaleString(locale)}</p>
															<h6><FormattedMessage id='ActivationDate' /></h6>
															{admin.userDetails.payedAt ?
																<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.payedAt?.toLocaleString(locale)}</p>
																: <p className='text-muted font-weight-medium mt-1 mb-5'></p>
															}
														</div>
														<div className='col-xl-4'>
															<h6><FormattedMessage id='PendingPayment' /></h6>
															{admin.userDetails.pendingPayment ?
																<p className='text-muted font-weight-medium mt-1 mb-5'><FormattedMessage id='Yes' /></p>
																: <p className='text-muted font-weight-medium mt-1 mb-5'><FormattedMessage id='No' /></p>
															}
															<h6><FormattedMessage id='WalletTRX' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.addressTRX}</p>
															<h6><FormattedMessage id='ApproximateBalanceEXC' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.amountExchanges}</p>
															<h6><FormattedMessage id='Credits' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.balance}</p>
														</div>
														<div className='col-xl-3'>
															<h6><FormattedMessage id='BotId' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.botId}</p>
															<h6><FormattedMessage id='Profit' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.profit}</p>
															<h6><FormattedMessage id='InviteCode' /></h6>
															<p className='text-muted font-weight-medium mt-1 mb-5'>{admin.userDetails.inviteCode}</p>
														</div>
														<div className='col-xl-1'>
															<button type='button' onClick={() => cleanUser()} className='btn header-item noti-icon waves-effect'>
																<i className='text-dark mdi mdi-arrow-left m-0' style={{ fontSize: '30px' }}></i>
															</button>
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

export default BrokersAdmin
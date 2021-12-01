import React, { useState } from 'react'
import { Table } from 'antd'
import { useSelector } from 'react-redux'
import { IState } from '../../../../models/state'
import Column from 'antd/lib/table/Column'
import { FormattedMessage } from 'react-intl'
import { Button, Form, Input, InputNumber } from 'antd'
import { Container } from '../../../../styles/modules/form'
import { toast } from 'react-toastify'
import { ws } from '../../../../functions/ws'
import { ActionCreators } from 'mondvision-common'
import FooterDashboard from '../../../../components/FooterDashboard'

const WalletBroker: React.FC = () => {

	const { user, broker } = useSelector((state: IState) => state)

	const [transfer, setTransfer] = useState(false)

	const withdraw = async () => {
		const row = (await form.validateFields())

		if (user?.authEnabled) {
			if (user.role === 'broker') {
				ws.send(ActionCreators.Broker.withdraw(row.wallet, row.amount, row.token))
			}
			form.resetFields()
		} else {
			toast.error('Enable Two Factor Authentication!', {
				position: 'top-right',
				autoClose: 5000,
				hideProgressBar: false,
				closeOnClick: true,
				pauseOnHover: true,
				draggable: true,
				progress: undefined,
			})
			form.resetFields()
		}
		setTransfer(false)
	}

	const [form] = Form.useForm()

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Wallet' /></h4>
								<div className='page-title-right'>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-3'>
							<div className='card withdraw-broker'>
								<div className='card-body'>
									<div className='profile-widgets py-3'>
										<div className='text-center align-items-center center'>
											<div className='col-md-4 mb-3'>
												<img src='https://www.onlygfx.com/wp-content/uploads/2020/11/stack-of-gold-coins-1.png' style={{maxWidth: '100%'}} />
											</div>
											<div className='mt-0'>
												<h1 className='text-white mb-0'>{user?.wallet?.balance.toFixed(2)} USDT</h1>
												<p className='text-white mt-0 pb-2'><FormattedMessage id='Available' /></p>
												<button type='button' onClick={() => setTransfer(true)} className='btn btn-danger waves-effect waves-light'>
													<i className='mdi mdi-account-arrow-right-outline font-size-16 align-middle mr-2'></i> <FormattedMessage id='Transfer' />
												</button>
											</div>
										</div>
									</div>
								</div>
							</div>
							{transfer && (user?.role === 'broker' || user?.role === 'admin') ?
								<div className='card withdraw-broker'>
									<div className='card-body text-muted'>
										<Container>
											<Form
												layout='vertical'
												form={form}
												onFinish={withdraw}
												initialValues={{ amount: '', wallet: '', token: '' }}
												requiredMark={false}>
												<Form.Item className='form-group' name='wallet' label={<FormattedMessage id='WalletTRC20' />} rules={[{ required: true },]}>
													<Input />
												</Form.Item>
												<Form.Item className='form-group' name='amount' label={<FormattedMessage id='AmountMin100' />} rules={[{ required: true },]}>
													<InputNumber style={{ width: '100%' }} min={100}/>
												</Form.Item>
												<Form.Item className='form-group' name='token' label={<FormattedMessage id='Token' />} rules={[{ required: true },]}>
													<Input />
												</Form.Item>
												<Form.Item>
													<Container>
														<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttonSend' htmlType='submit'>
															<FormattedMessage id='Withdraw' />
														</Button>
													</Container>
												</Form.Item>
											</Form>
											<p className='text-muted font-weight-medium'>
												<FormattedMessage id='NetworkFee5USDT' />
											</p>
										</Container>
									</div>
								</div>
								: <div></div>
							}
						</div>
						<div className='col-md-12 col-xl-9'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-12'>
											<div className='card'>
												<div className='card-body'>
													<div className='timeline-count mt-2'>
														<div className='row'>
															<div className='table-responsive mt-0'>
																<Table
																	dataSource={broker?.statement}
																	summary={() => {
																		return (
																			<>
																				<Table.Summary.Row>
																					<Table.Summary.Cell index={0} className='font-weight-bold'><FormattedMessage id='Total' /></Table.Summary.Cell>
																					{broker?.statement ?
																						<Table.Summary.Cell index={1} className='font-weight-bold'>
																							{user?.wallet?.balance.toFixed(2)}
																						</Table.Summary.Cell>
																						: <div></div>}
																				</Table.Summary.Row>
																			</>
																		)
																	}}
																>
																	<Column title={<FormattedMessage id='Name' />} dataIndex='name' key='name' />
																	<Column title={<FormattedMessage id='Amount' />} dataIndex='amount' key='amount' />
																	<Column title={<FormattedMessage id='Bot' />} dataIndex='botId' key='botId' />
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

export default WalletBroker
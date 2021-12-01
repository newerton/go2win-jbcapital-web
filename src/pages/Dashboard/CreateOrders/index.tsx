import { Button, Form, Input, InputNumber, Select } from 'antd'
import { ActionCreators, IOrder, Order } from 'mondvision-common'
import React from 'react'
import { useSelector } from 'react-redux'
import { FormattedMessage } from 'react-intl'
import { Redirect } from 'react-router'
import RightBar from '../../../components/DRightbar'
import FooterDashboard from '../../../components/FooterDashboard'
import { IState } from '../../../models/state'
import { Container } from '../../../styles/modules/form'
import swal from 'sweetalert'
import { ws } from '../../../functions/ws'
import { toast } from 'react-toastify'

const CreateOrders: React.FC = () => {

	const { botSelected, user, exchanges } = useSelector((state: IState) => state)

	if (!botSelected) {
		return <Redirect to='/dashboard/bots' />
	}

	const createOrder = async () => {
		const row = (await form.validateFields())
		const order: IOrder = new Order()
		order.exchangeName = row.exchangeName
		order.type = row.type
		order.symbol = row.symbol
		order.side = row.side
		order.amount = row.amount
		order.price = row.price
		order.botId = botSelected!

		if (user?.authEnabled) {
			await swal('Continue creating Order?', {
				icon: 'info',
				closeOnEsc: false,
				closeOnClickOutside: false,
				buttons: {
					cancel: {
						text: 'Cancel',
						value: false,
						visible: true,
						className: '',
						closeModal: true,
					},
					confirm: {
						text: 'OK',
						value: true,
						visible: true,
						className: '',
						closeModal: true,
					},
				},
			}).then((isConfirm: boolean) => {
				if (isConfirm) {
					ws.send(ActionCreators.Order.create(order, row.token))
					form.resetFields()
				} else {
					return
				}
			})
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
	}

	const [form] = Form.useForm()
	
	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='CreateManualOrder' /></h4>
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
										<div className='col-12'>
											<Form
												layout='vertical'
												form={form}
												onFinish={createOrder}
												initialValues={{ amount: '', price: '', token: '' }}
												requiredMark={false}>
												<Form.Item name='exchangeName' label={<FormattedMessage id='ExchangeName' />} rules={[{ required: true },]}>
													<Select>
														{exchanges ?
															exchanges.map(e => {
																return (
																	<Select.Option value={e.name}>{e.name}</Select.Option>
																)
															})
															: <div></div>
														}
													</Select>
												</Form.Item>
												<Form.Item name='type' label={<FormattedMessage id='Type' />} rules={[{ required: true },]}>
													<Select>
														<Select.Option value='limit'><FormattedMessage id='Limit' /></Select.Option>
														<Select.Option value='market'><FormattedMessage id='Market' /></Select.Option>
													</Select>
												</Form.Item>
												<Form.Item name='symbol' label={<FormattedMessage id='Symbol' />} rules={[{ required: true },]}>
													<Select>
														<Select.Option value='btcusd'>btcusd</Select.Option>
														<Select.Option value='ethusd'>ethusd</Select.Option>
														<Select.Option value='bnbusd'>bnbusd</Select.Option>
														<Select.Option value='chzusd'>chzusd</Select.Option>
														<Select.Option value='linkusd'>linkusd</Select.Option>
														<Select.Option value='adausd'>adausd</Select.Option>
													</Select>
												</Form.Item>
												<Form.Item name='side' label={<FormattedMessage id='Side' />} rules={[{ required: true },]}>
													<Select>
														<Select.Option value='sell'><FormattedMessage id='Sell' /></Select.Option>
														<Select.Option value='buy'><FormattedMessage id='Buy' /></Select.Option>
													</Select>
												</Form.Item>
												<Form.Item name='amount' label={<FormattedMessage id='Amount' />} rules={[{ required: true },]}>
													<InputNumber style={{ width: 350 }} />
												</Form.Item>
												<Form.Item name='price' label={<FormattedMessage id='Price' />} rules={[{ required: true },]}>
													<InputNumber style={{ width: 350 }} />
												</Form.Item>
												<Form.Item name='token' label={<FormattedMessage id='Token' />} rules={[{ required: true },]}>
													<Input style={{ width: 350 }} />
												</Form.Item>
												<Form.Item>
													<Container>
														<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonSend' htmlType='submit'>
															<FormattedMessage id='CreateOrder' />
														</Button>
													</Container>
												</Form.Item>
											</Form>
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

export default CreateOrders

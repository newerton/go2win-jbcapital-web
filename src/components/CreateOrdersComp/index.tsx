import React from 'react'
import swal from 'sweetalert'
import { toast } from 'react-toastify'
import { Container } from '../../styles/layouts/components/CreateOrders'
import { useSelector } from 'react-redux'
import { IState } from '../../models/state'
import { ws } from '../../functions/ws'
import { ActionCreators, IOrder, Order } from 'mondvision-common'
import { Form, InputNumber, Select } from 'antd'
import { FormSubmitOrder } from '../../styles/layouts/components/Input'

const CreateOrdersComp: React.FC = () => {
	const { user, botSelected, exchanges } = useSelector((state: IState) => state)

	const Submit = async () => {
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
			await swal('Are you sure?', {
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
		}
	}

	const [form] = Form.useForm()
	const { Option } = Select

	return (
		<>
			<Container>
				<Form
					form={form}
					layout='vertical'
					initialValues={{ amount: '', price: '', token: '' }}
				>
					<Form.Item name='exchangeName' label='Exchange Name' rules={[{ required: true },]}>
						<Select>
							{exchanges ?
								exchanges.map(e => {
									return (
										<Option value={e.name}>{e.name}</Option>
									)
								})
								: <div></div>
							}
						</Select>
					</Form.Item>
					<Form.Item name='type' label='Type' rules={[{ required: true },]}>
						<Select>
							<Option value='limit'>limit</Option>
							<Option value='market'>market</Option>
						</Select>
					</Form.Item>
					<Form.Item name='symbol' label='Symbol' rules={[{ required: true },]}>
						<Select>
							<Option value='btcusd'>btcusd</Option>
							<Option value='ethusd'>ethusd</Option>
							<Option value='bnbusd'>bnbusd</Option>
							<Option value='chzusd'>chzusd</Option>
							<Option value='linkusd'>linkusd</Option>
							<Option value='adausd'>adausd</Option>
						</Select>
					</Form.Item>
					<Form.Item name='side' label='Side' rules={[{ required: true },]}>
						<Select>
							<Option value='sell'>sell</Option>
							<Option value='buy'>buy</Option>
						</Select>
					</Form.Item>
					<Form.Item name='amount' label='Amount' rules={[{ required: true },]}>
						<InputNumber style={{ width: 350 }} />
					</Form.Item>
					<Form.Item name='price' label='Price' rules={[{ required: true },]}>
						<InputNumber style={{ width: 350 }} />
					</Form.Item>
					<Form.Item name='token' label='Token' rules={[{ required: true },]}>
						<InputNumber style={{ width: 350 }} />
					</Form.Item>
					<Form.Item>
						<FormSubmitOrder type='submit' onClick={() => Submit()}>Create</FormSubmitOrder>
					</Form.Item>
				</Form>
			</Container>
				{/* <Formik
					onSubmit={(v) => Submit(v, v.token)}
					initialValues={values}
					validationSchema={validations}
					render={() => (
						<>
							<FormikForm>
								<Form>
									<FormRow>
										<Label>Exchange</Label>

										<Text name='exchangeName' />

										<ContainerError>
											<CustomError component='p' name='exchangeName' />
										</ContainerError>
									</FormRow>

									<FormRow>
										<Label>Symbol</Label>

										<Field as='select' name='symbol'>
											<option value='btc'>BTC</option>

											<option value='usd'>USD</option>
										</Field>

										<ContainerError>
											<CustomError component='p' name='symbol' />
										</ContainerError>
									</FormRow>

									<FormRow>
										<Label>Side</Label>

										<Field as='select' name='side'>
											<option value='buy'>Buy</option>

											<option value='sell'>Sell</option>
										</Field>

										<ContainerError>
											<CustomError component='p' name='side' />
										</ContainerError>
									</FormRow>

									<FormRow>
										<Label>Type</Label>

										<Field as='select' name='type'>
											<option value='market'>Market</option>

											<option value='limit'>Limit</option>
										</Field>

										<ContainerError>
											<CustomError component='p' name='type' />
										</ContainerError>
									</FormRow>

									<FormRow>
										<Label>Amount</Label>

										<Text name='amount' />

										<ContainerError>
											<CustomError component='p' name='amount' />
										</ContainerError>
									</FormRow>

									<FormRow>
										<Label>Price</Label>

										<Text name='price' />

										<ContainerError>
											<CustomError component='p' name='price' />
										</ContainerError>
									</FormRow>
									<FormRow>
										<Label>Token</Label>

										<Text name='token' />

										<ContainerError>
											<CustomError component='p' name='token' />
										</ContainerError>
									</FormRow>

									<FormRow>
										<FormSubmit type='submit'>Enviar</FormSubmit>
									</FormRow>
								</Form>
							</FormikForm>
						</>
					)}
				/> */}
		</>
	)
}

export default CreateOrdersComp

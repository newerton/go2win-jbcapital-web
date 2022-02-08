import React from 'react'
import FooterDashboard from '../../../../components/FooterDashboard'
import { ws } from '../../../../functions/ws'
import { ActionCreators } from 'jbcapital-common'
import { Container } from '../../../../styles/modules/form'
import { Button, Form, Input, InputNumber, Radio } from 'antd'
import { FormattedMessage } from 'react-intl'

const AdminTools: React.FC = () => {

	const sendTempAccess = async (): Promise<void> => {
		const row = (await form.validateFields())
		ws.send(ActionCreators.Admin.temporaryAccess(row.email))
		resetForms()
	}
	const sendBlockAccess = async (): Promise<void> => {
		const row = (await form9.validateFields())
		ws.send(ActionCreators.Admin.blockAccess(row.email))
		resetForms()
	}
	const defineBroker = async (): Promise<void> => {
		const row = (await form2.validateFields())
		ws.send(ActionCreators.Admin.defineBroker(row.email, row.inviteCode))
		resetForms()
	}
	const undefineBroker = async (): Promise<void> => {
		const row = (await form3.validateFields())
		ws.send(ActionCreators.Admin.undefineBroker(row.email))
		resetForms()
	}

	const processBrokerWithdraw = async (): Promise<void> => {
		const row = (await form4.validateFields())
		ws.send(ActionCreators.Admin.processBrokerWithdraw(row.paymentId, row.hash, row.transactionFee))
		resetForms()
	}

	const releaseAnnuity = async (): Promise<void> => {
		const row = (await form5.validateFields())
		ws.send(ActionCreators.Admin.annuityFree(row.email))
		resetForms()
	}

	const changeTokenTrade = async (): Promise<void> => {
		const row = (await form6.validateFields())
		ws.send(ActionCreators.Admin.changeTokenTrade(row.token))
		resetForms()
	}

	const tradeDigitOverIdx100 = async (): Promise<void> => {
		const row = (await form7.validateFields())
		let apis: string[] = []
		apis = row.tokenApis.split(';')
		ws.send(ActionCreators.Admin.buyContract(row.amount, apis, row.qtd))
		// resetForms()
	}

	const tradeForAllAccountsStake = async (): Promise<void> => {
		const row = (await form8.validateFields())
		ws.send(ActionCreators.Admin.tradeForAllAccountsStake(row.entry))
	}

	const tradeDigitOverIdx100Usd = async (): Promise<void> => {
		const row = (await form10.validateFields())
		let apis: string[] = []
		apis = row.tokenApis.split(';')
		ws.send(ActionCreators.Admin.buyContractUsd(row.amount, apis, row.qtd))
		// resetForms()
	}

	const changeUsdTokenTrade = async (): Promise<void> => {
		const row = (await form11.validateFields())
		ws.send(ActionCreators.Admin.changeUsdTokenTrade(row.token))
		resetForms()
	}

	const resetForms = async (): Promise<void> => {
		form.resetFields()
		form2.resetFields()
		form3.resetFields()
		form4.resetFields()
		form5.resetFields()
		form6.resetFields()
		form7.resetFields()
		form8.resetFields()
		form9.resetFields()
		form10.resetFields()
		form11.resetFields()
	}

	const [form] = Form.useForm()
	const [form2] = Form.useForm()
	const [form3] = Form.useForm()
	const [form4] = Form.useForm()
	const [form5] = Form.useForm()
	const [form6] = Form.useForm()
	const [form7] = Form.useForm()
	const [form8] = Form.useForm()
	const [form9] = Form.useForm()
	const [form10] = Form.useForm()
	const [form11] = Form.useForm()

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Tools' /></h4>
								<div className='page-title-right'>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<h2><FormattedMessage id='ChangeTokenTrade' /></h2>
									<Container>
										<Form
											layout='vertical'
											form={form6}
											onFinish={changeTokenTrade}
											initialValues={{ token: '' }}
											requiredMark={false}>
											<Form.Item className='form-group' name='token' label={<FormattedMessage id='TokenTrade' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item>
												<Container>
													<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttonTokenTrade' htmlType='submit'>
														<FormattedMessage id='Change' />
													</Button>
												</Container>
											</Form.Item>
										</Form>
									</Container>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<h2><FormattedMessage id='TemporarilyLiberateUser' /></h2>
									<Container>
										<Form
											layout='vertical'
											form={form}
											onFinish={sendTempAccess}
											initialValues={{ email: '' }}
											requiredMark={false}>
											<Form.Item className='form-group' name='email' label={<FormattedMessage id='Email' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item>
												<Container>
													<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttonTempAccess' htmlType='submit'>
														<FormattedMessage id='Liberate' />
													</Button>
												</Container>
											</Form.Item>
										</Form>
									</Container>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<h2><FormattedMessage id='BlockUser' /></h2>
									<Container>
										<Form
											layout='vertical'
											form={form9}
											onFinish={sendBlockAccess}
											initialValues={{ email: '' }}
											requiredMark={false}>
											<Form.Item className='form-group' name='email' label={<FormattedMessage id='Email' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item>
												<Container>
													<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttonBlockAccess' htmlType='submit'>
														<FormattedMessage id='Block' />
													</Button>
												</Container>
											</Form.Item>
										</Form>
									</Container>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<h2><FormattedMessage id='DefineBroker' /></h2>
									<Container>
										<Form
											layout='vertical'
											form={form2}
											onFinish={defineBroker}
											initialValues={{ email: '', inviteCode: '' }}
											requiredMark={false}>
											<Form.Item className='form-group' name='email' label={<FormattedMessage id='Email' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item className='form-group' name='inviteCode' label={<FormattedMessage id='InviteCode' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item>
												<Container>
													<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttonDefineBroker' htmlType='submit'>
														<FormattedMessage id='DefineBroker' />
													</Button>
												</Container>
											</Form.Item>
										</Form>
									</Container>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<h2><FormattedMessage id='UndefineBroker' /></h2>
									<Container>
										<Form
											layout='vertical'
											form={form3}
											onFinish={undefineBroker}
											initialValues={{ email: '' }}
											requiredMark={false}>
											<Form.Item className='form-group' name='email' label={<FormattedMessage id='Email' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item>
												<Container>
													<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttonUndefineBroker' htmlType='submit'>
														<FormattedMessage id='UndefineBroker' />
													</Button>
												</Container>
											</Form.Item>
										</Form>
									</Container>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<h2><FormattedMessage id='ProcessBrokerWithdraw' /></h2>
									<Container>
										<Form
											layout='vertical'
											form={form4}
											onFinish={processBrokerWithdraw}
											requiredMark={false}>
											<Form.Item className='form-group' name='paymentId' label='Payment Id' rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item className='form-group' name='hash' label='Hash' rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item className='form-group' name='transactionFee' label={<FormattedMessage id='TransactionFee' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item>
												<Container>
													<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttonProcessBrokerWithdraw' htmlType='submit'>
														<FormattedMessage id='ProcessBrokerWithdraw' />
													</Button>
												</Container>
											</Form.Item>
										</Form>
									</Container>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<h2><FormattedMessage id='ReleaseAnnuity' /></h2>
									<Container>
										<Form
											layout='vertical'
											form={form5}
											onFinish={releaseAnnuity}
											initialValues={{ email: '' }}
											requiredMark={false}>
											<Form.Item className='form-group' name='email' label={<FormattedMessage id='Email' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item>
												<Container>
													<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttonReleaseAnnuity' htmlType='submit'>
														<FormattedMessage id='ReleaseAnnuity' />
													</Button>
												</Container>
											</Form.Item>
										</Form>
									</Container>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<h2><FormattedMessage id='TradeDigitOverIdx100' /></h2>
									<Container>
										<Form
											layout='vertical'
											form={form7}
											onFinish={tradeDigitOverIdx100}
											requiredMark={false}>
											<Form.Item className='form-group' name='tokenApis' label={<FormattedMessage id='TokenApi' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item className='form-group' name='amount' label={<FormattedMessage id='Amount' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item className='form-group' name='qtd' label={<FormattedMessage id='QtdCalls' />} rules={[{ required: true },]}>
												<InputNumber />
											</Form.Item>
											<Form.Item>
												<Container>
													<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttontradeDigitOverIdx100' htmlType='submit'>
														<FormattedMessage id='TradeDigitOverIdx100' />
													</Button>
												</Container>
											</Form.Item>
										</Form>
									</Container>
								</div>
							</div>
						</div>
					</div>
					{/* <div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<h2><FormattedMessage id='TradeDigitOverIdx100AllAcct' /></h2>
									<Container>
										<Form
											layout='vertical'
											form={form8}
											onFinish={tradeForAllAccountsStake}
											requiredMark={false}>
											<Form.Item className='radio-group' name='entry' label={<FormattedMessage id='Entry' />} rules={[{ required: true },]}>
												<Radio.Group>
													<Radio value='3'>3%</Radio>
													<Radio value='5'>5%</Radio>
												</Radio.Group>
											</Form.Item>
											<Form.Item>
												<Container>
													<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttontradeForAllAccountsStake' htmlType='submit'>
														<FormattedMessage id='TradeDigitOverIdx100AllAcct' />
													</Button>
												</Container>
											</Form.Item>
										</Form>
									</Container>
								</div>
							</div>
						</div>
					</div> */}
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<h2><FormattedMessage id='ChangeTokenTradeUsd' /></h2>
									<Container>
										<Form
											layout='vertical'
											form={form11}
											onFinish={changeUsdTokenTrade}
											initialValues={{ token: '' }}
											requiredMark={false}>
											<Form.Item className='form-group' name='token' label={<FormattedMessage id='TokenTrade' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item>
												<Container>
													<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttonUsdTokenTrade' htmlType='submit'>
														<FormattedMessage id='Change' />
													</Button>
												</Container>
											</Form.Item>
										</Form>
									</Container>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<h2><FormattedMessage id='TradeDigitOverIdx100USD' /></h2>
									<Container>
										<Form
											layout='vertical'
											form={form10}
											onFinish={tradeDigitOverIdx100Usd}
											requiredMark={false}>
											<Form.Item className='form-group' name='tokenApis' label={<FormattedMessage id='TokenApi' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item className='form-group' name='amount' label={<FormattedMessage id='Amount' />} rules={[{ required: true },]}>
												<Input />
											</Form.Item>
											<Form.Item className='form-group' name='qtd' label={<FormattedMessage id='QtdCalls' />} rules={[{ required: true },]}>
												<InputNumber />
											</Form.Item>
											<Form.Item>
												<Container>
													<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttontradeDigitOverIdx100USD' htmlType='submit'>
														<FormattedMessage id='TradeDigitOverIdx100USD' />
													</Button>
												</Container>
											</Form.Item>
										</Form>
									</Container>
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

export default AdminTools
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Redirect } from 'react-router-dom'
import { IState } from '../../models/state'
import { FormattedMessage } from 'react-intl'
import logoImg from './../../assets/img/logo-sm-dark.png'
import { Button, Form, Input } from 'antd'
import { Container } from '../../styles/modules/form'
import LanguageChange from '../../components/LanguageChange'
import { ActionCreators } from 'jbcapital-common'
import { ws } from '../../functions/ws'
import Usdt from './../../assets/img/usdt.jpg'
import { history } from '../../App'

const Pending: React.FC = () => {

	const user = useSelector((state: IState) => state.user)
	const [isBotNamed, setisBotNamed] = useState(() => {
		if (user && user.wallet && user.wallet.statement && user.wallet.statement.filter(p => !p.hash).length > 0) {
			return true
		}
		return false
	})

	if (!user) {
		return <Redirect to='/login' />
	}

	let amount = 0
	const qrCodeUrlBase = 'https://chart.googleapis.com/chart?chs=200x200&chld=M%7C0&cht=qr&chl='
	let qrCodeUrl = ''
	if (user && user.wallet && user.wallet.statement && user.wallet.statement.length > 0 && user.addressTRX) {
		for (const st of user.wallet.statement) {
			if (!st.hash) {
				amount = st.amount
				qrCodeUrl = qrCodeUrlBase + encodeURIComponent(user.addressTRX)
			}
		}
	}

	const onSubmit = async () => {
		const sendButton = document.getElementById('buttonUndefineBroker') as HTMLButtonElement
		sendButton.disabled = true
		const row = (await form.validateFields())
		ws.send(ActionCreators.Register.selectPlan(row.botId, 1))
		form.resetFields()
		setTimeout(function () {
			setisBotNamed(true)
			history.push('/pending')
		}, 3000);
	}

	const [form] = Form.useForm()

	return (
		<>
			<div className='account-pages my-5 pt-sm-5'>
				<div className='container'>
					<div className='row justify-content-center'>
						<div className='col-md-8 col-lg-6 col-xl-5'>
							<LanguageChange />
							<div className='card overflow-hidden'>
								<div className='bg-login text-center'>
									<div className='bg-login-overlay'></div>
									<div className='position-relative'>
										<h5 className='text-white font-size-20'><FormattedMessage id='WelcomeBack' /></h5>
										<a href='/login' className='logo logo-admin mt-4'>
											<img src={logoImg} alt='' height='30' />
										</a>
									</div>
								</div>
								{isBotNamed ?
									<div className='card-body pt-5'>
										<div className='p-2'>
											{(user.addressTRX !== '' && amount !== 0 && qrCodeUrl !== '') ?
												<div className='mt-2'>
													<h4 className='card-title mb-4 font-size-20'><FormattedMessage id='InitialDepositAndAnnuity' /></h4>
													<p className='mr-2 font-size-16 mt-3'><FormattedMessage id='SendUSDTWalletInitial' /></p>
													<p className='mr-2 font-size-14 mt-1'><FormattedMessage id='SuggestedValue' />{amount.toFixed(2)} USDT</p>
													<p className='mr-2 mt-1 text-center'><img src={Usdt} alt='Usdt' height='50' /></p>
													<p className='mr-2 mt-1 text-center'><img src={qrCodeUrl} alt='QR Code' height='100' /></p>
													<p className='mr-2 font-size-14 mt-2 text-center font-weight-bold'>{user.addressTRX}</p>
													<p><FormattedMessage id='Payment24Hours' /></p>
												</div>
												: <div className='mt-2'>
													<p><FormattedMessage id='TryAgainLater' /></p>
												</div>
											}
										</div>
									</div>
								: <div className='card-body pt-5'>
										<div className='p-2'>
											<div className='mt-2'>
												<h4 className='card-title mb-4 font-size-20'><FormattedMessage id='InitialDepositAndAnnuity' /></h4>
												<p className='mr-2 font-size-16 mt-3'><FormattedMessage id='InitialDescription' /></p>
												<Container>
													<Form
														layout='vertical'
														form={form}
														onFinish={onSubmit}
														initialValues={{ botId: '' }}
														requiredMark={false}>
														<Form.Item className='form-group' name='botId' label={<FormattedMessage id='BotNameInitial' />} rules={[{ required: true },]}>
															<Input />
														</Form.Item>
														<Form.Item>
															<Container>
																<Button className='btn btn-danger btn-block waves-effect mt-2 waves-light' id='buttonUndefineBroker' htmlType='submit'>
																	OK
																</Button>
															</Container>
														</Form.Item>
													</Form>
												</Container>
											</div>
										</div>
									</div>
								}
							</div>
							<div className='mt-5 text-center'>
								<p>© 2021 JBCapitalsp</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default Pending

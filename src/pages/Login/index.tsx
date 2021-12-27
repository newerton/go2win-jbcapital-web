import { ActionCreators } from 'jbcapital-common'
import React from 'react'
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux'
import { Redirect } from 'react-router-dom'
import { ws } from '../../functions/ws'
import { IState } from '../../models/state'
import { FormattedMessage } from 'react-intl'
import { Form, Input, Button } from 'antd'
import { Container } from '../../styles/modules/form'
import logoImg from './../../assets/img/logo-sm-dark.png'
import LanguageChange from '../../components/LanguageChange'

const Login: React.FC = () => {

	const locale = useSelector((state: IState) => state.locale)

	const dispatch = useDispatch()
	if (locale !== 'pt-BR' && locale !== 'en-US' && locale !== 'es-ES') {
		dispatch({ type: 'locale.change', locale: 'pt-BR' })
	}

	const onSubmit = async (v: any) => {
		const { email, password, token } = v
		const sendButton = document.getElementById('buttonLogin') as HTMLButtonElement
		sendButton.disabled = true

		try {
			ws.send(
				ActionCreators.User.login({
					email,
					password,
					auth: token,
				}),
			)
		} catch (e) {
			toast.error('Try again later!', {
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
	
	const user = useSelector((state: IState) => state.user)

	if (user !== null) {
		return <Redirect to='/dashboard'></Redirect>
	}

	return (
		<>
			<Container>
				<div className='account-pages my-2 pt-sm-5'>
					<div className='container'>
						<div className='row justify-content-center'>
							<div className='col-md-8 col-lg-6 col-xl-5'>
								<LanguageChange />
								<div className='card overflow-hidden'>
									<div className='bg-login text-center'>
										<div className='bg-login-overlay'></div>
										<div className='position-relative'>
											<h5 className='text-white font-size-20'><FormattedMessage id='WelcomeBack' /></h5>
											<p className='text-white-50 mb-0'><FormattedMessage id='LoginToContinue' /></p>
											<a href='/login' className='logo logo-admin mt-4'>
												<img src={logoImg} alt='' height='60' />
											</a>
										</div>
									</div>
									<div className='card-body pt-5'>
										<div className='p-2'>
											<Form
												form={form}
												className='form-horizontal'
												onFinish={onSubmit}
												layout='vertical'
												requiredMark={false}
												initialValues={{ email: '', password: '', token: '' }}
											>
												<Form.Item className='form-group' style={{ margin: '0', marginBottom: '0.7rem' }} label={<FormattedMessage id='Email' />} name='email' rules={[{ required: true, message: <FormattedMessage id='ErrorEmail' /> },]}>
													<Input className='form-control' style={{ border: '1px solid #ced4da', borderRadius: '.25rem' }} />
												</Form.Item>
												<Form.Item style={{ margin: '0', marginBottom: '0.7rem' }} label={<FormattedMessage id='Password' />} name='password' rules={[{ required: true, message: <FormattedMessage id='ErrorPassword' /> },]}>
													<Input.Password id='passInput' className='form-control' style={{ border: '1px solid #ced4da', borderRadius: '.25rem' }} />
												</Form.Item>
												{/* <Form.Item style={{ margin: '0', marginBottom: '0.7rem' }} label={<FormattedMessage id='Token' />} name='token' >
													<Input className='form-control' style={{ border: '1px solid #ced4da', borderRadius: '.25rem' }} />
												</Form.Item> */}
												<Form.Item className='mt-4'>
													<Button className='btn btn-dark btn-block waves-effect waves-light' id='buttonLogin' htmlType='submit'>
														<FormattedMessage id='Enter' />
													</Button>
												</Form.Item>
												<div className='mt-4 text-center'>
													<a href='/forgotpassword' className='text-muted'><i className='mdi mdi-lock mr-1'></i><FormattedMessage id='ForgotPassword' /></a>
												</div>
											</Form>
										</div>
									</div>
								</div>
								<div className='mt-5 text-center'>
									<p><FormattedMessage id='StillDontHaveAccount' /><a href='/' className='font-weight-medium text-primary'><FormattedMessage id='RegisterNow' /></a> </p>
									<p>© 2021 JBCapitalsp</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</Container>
		</>
	)
}

export default Login

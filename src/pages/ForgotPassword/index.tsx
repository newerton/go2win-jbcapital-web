import { ActionCreators } from 'jbcapital-common'
import React from 'react'
import { toast } from 'react-toastify'
import { useSelector } from 'react-redux'
import { Redirect } from 'react-router-dom'
import { FormattedMessage } from 'react-intl'
import { ws } from '../../functions/ws'
import { IState } from '../../models/state'
import { Container } from '../../styles/modules/form'
import logoImg from './../../assets/img/logo-sm-dark.png'
import { Form, Input, Button } from 'antd'
import LanguageChange from '../../components/LanguageChange'

const ForgotPassword: React.FC = () => {

	const onSubmit = async (v: any) => {
		const { email } = v

		try {
			ws.send(ActionCreators.User.resetPassword(email))
		} catch (e) {
			toast.error(<FormattedMessage id='TryAgainLater' />, {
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
				<div className='account-pages my-5 pt-sm-5'>
					<div className='container'>
						<div className='row justify-content-center'>
							<div className='col-md-8 col-lg-6 col-xl-5'>
								<LanguageChange />
								<div className='card overflow-hidden'>
									<div className='bg-login text-center'>
										<div className='bg-login-overlay'></div>
										<div className='position-relative'>
											<h5 className='text-white font-size-20'><FormattedMessage id='PasswordRecovery' /></h5>
											<p className='text-white-50 mb-0'><FormattedMessage id ='EnterEmailPasswordRecovery' /></p>
											<a href='/login' className='logo logo-admin mt-4'>
												<img src={logoImg} alt='' height='30' />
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
												initialValues={{ email: ''}}
											>
												<Form.Item className='form-group' style={{ margin: '0', marginBottom: '0.7rem' }} label={<FormattedMessage id='Email' />} name='email' rules={[{ required: true, message: <FormattedMessage id='ErrorEmail' /> },]}>
													<Input className='form-control' style={{ border: '1px solid #ced4da', borderRadius: '.25rem' }} />
												</Form.Item>
												<Form.Item className='form-group row mb-0'>
													<div className="col-12 text-right p-0">
														<Button className='btn btn-primary w-md waves-effect waves-light' id='buttonSendPass' htmlType='submit'>
															<FormattedMessage id='Send' />
														</Button>
													</div>
												</Form.Item>
											</Form>
										</div>
									</div>
								</div>
								<div className='mt-5 text-center'>
									<p><FormattedMessage id='Remembered' /><a href='/login' className='font-weight-medium text-primary'><FormattedMessage id='AccessAccount' /></a> </p>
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

export default ForgotPassword

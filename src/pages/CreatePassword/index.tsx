import { ActionCreators } from 'jbcapital-common'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from './../../assets/img/logo.png'
import { toast } from 'react-toastify'
import { useSelector } from 'react-redux'
import { Redirect } from 'react-router-dom'
import { ws } from '../../functions/ws'
import { FormattedMessage } from 'react-intl'
import { IState } from '../../models/state'
import PasswordStrengthBar from 'react-password-strength-bar'
import logoImg from './../../assets/img/logo-sm-dark.png'
import { Form, Input, Button } from 'antd'
import { Container } from '../../styles/modules/form'

const CreatePassword: React.FC = () => {

	const [form] = Form.useForm()

	const [pass, setPassword] = useState('')
	const [score, setScore] = useState(0)
	const user = useSelector((state: IState) => state.user)

	const onSubmit = async (v: any) => {
		const { password, confirmPassword } = v
		if (!password || !confirmPassword || password !== confirmPassword) {
			toast.error(<FormattedMessage id='ErrorPasswordConfirmMatch' />)
			return
		}

		if (score < 2) {
			toast.error(<FormattedMessage id='ErrorStrongerPassword' />)
			return
		}

		const sendButton = document.getElementById('createButton') as HTMLButtonElement
		sendButton.disabled = true

		ws.send(ActionCreators.User.changePassword(password))
	}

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
								<div className='card overflow-hidden'>
									<div className='bg-login text-center'>
										<div className='bg-login-overlay'></div>
										<div className='position-relative'>
											<h5 className='text-white font-size-20'><FormattedMessage id='ResetPassword' /></h5>
											<p className='text-white-50 mb-0'><FormattedMessage id='ChooseNewPassword' /></p>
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
												initialValues={{ name: '', email: '', phone: '', password: '', confirmPassword: '' }}
											>
												<Form.Item style={{ margin: '0', marginBottom: '0.7rem' }} label={<FormattedMessage id='Password' />} name='password' rules={[{ required: true, message: <FormattedMessage id='ErrorPassword' /> },]}>
													<Input.Password id='passInput' className='form-control' style={{ border: '1px solid #ced4da', borderRadius: '.25rem' }} onChange={(e) => setPassword(e.target.value)} />
												</Form.Item>
												<PasswordStrengthBar minLength={8} password={pass} onChangeScore={(newScore) => setScore(newScore)} />
												<Form.Item style={{ margin: '0', marginBottom: '0.7rem' }} label={<FormattedMessage id='Password' />} name='confirmPassword' rules={[{ required: true, message: <FormattedMessage id='ErrorPasswordConfirm' /> },]}>
													<Input.Password id='passInput' className='form-control' style={{ border: '1px solid #ced4da', borderRadius: '.25rem' }} />
												</Form.Item>
												<Form.Item className='mt-2'>
													<Button className='btn btn-primary btn-block waves-effect waves-light' id='createButton' htmlType='submit'>
														<FormattedMessage id='ResetPassword' />
													</Button>
												</Form.Item>
											</Form>
										</div>
									</div>
								</div>
								<div className='mt-5 text-center'>
									<p><FormattedMessage id='StillDontHaveAccount' /> <a href='/' className='font-weight-medium text-primary'><FormattedMessage id='RegisterNow' /> </a> </p>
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

export default CreatePassword

import React, { useEffect } from 'react'
import { Button, Form, Input } from 'antd'
import { useSelector } from 'react-redux'
import { IState } from '../../../models/state'
import { Container } from '../../../styles/modules/form'
import FooterDashboard from '../../../components/FooterDashboard'
import RightBar from '../../../components/DRightbar'
import swal from 'sweetalert'
import { ws } from '../../../functions/ws'
import { ActionCreators } from 'mondvision-common'
import { toast } from 'react-toastify'
import AppStore from './../../../assets/img/appStore.png'
import GoogleStore from './../../../assets/img/googlePlay.png'
import config from './../../../config.json'
import { FormattedMessage } from 'react-intl'
import { Redirect } from 'react-router'

const Profile: React.FC = () => {

	const { user, security } = useSelector((state: IState) => state)

	useEffect(() => {
		if (!user?.authEnabled) {
			ws.send(ActionCreators.Security.getAuth())
		}
	}, [])

	if (user?.role === 'simulatorAdmin') {
		return <Redirect to='/dashboard' />
	}

	const updateUser = async () => {
		const row = (await form.validateFields())

		if (user?.authEnabled) {
			await swal('Update User Data?', {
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
					ws.send(ActionCreators.User.update({
						name: row.name,
						phone: row.phone,
						dateOfBirth: row.dateOfBirth,
					},row.token))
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

		form.resetFields(['token'])
	}

	const qrCodeUrlBase = 'https://chart.googleapis.com/chart?chs=200x200&chld=M%7C0&cht=qr&chl='
	const otpauth = `otpauth://totp/${config.url}:${user?.email}?secret=${security.secret}&issuer=${config.url}`
	const qrCodeUrl = qrCodeUrlBase + encodeURIComponent(otpauth)

	interface IAuth {
		token: string
	}

	const authEnable = ({ token }: IAuth) => {
		ws.send(ActionCreators.Security.authEnable(security.secret, token))
	}

	const authDisable = ({ token }: IAuth) => {
		ws.send(ActionCreators.Security.authDisable(token))
	}

	const [form] = Form.useForm()
	const [form2] = Form.useForm()

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Profile' /></h4>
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
											<h4 className='card-title mb-4'><FormattedMessage id='UserData' /></h4>
											<Form
												layout='vertical'
												form={form}
												onFinish={updateUser}
												requiredMark={false}
												initialValues={{ name: user?.name, phone: user?.phone, dateOfBirth: user?.dateOfBirth }}
											>
												<Form.Item name='email' label={user?.email}>
												</Form.Item>
												<Form.Item name='name' label={<FormattedMessage id='Name' />} rules={[{ required: true },]}>
													<Input />
												</Form.Item>
												<Form.Item name='phone' label={<FormattedMessage id='Phone' />} rules={[{ required: true },]}>
													<Input />
												</Form.Item>
												<Form.Item name='dateOfBirth' label={<FormattedMessage id='BirthDate' />} rules={[{ required: true },]}>
													<Input />
												</Form.Item>
												<Form.Item name='token' label={<FormattedMessage id='Token' />} rules={[{ required: true },]}>
													<Input style={{ width: 350 }} />
												</Form.Item>
												<Form.Item>
													<Container>
														<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonSend' htmlType='submit'>
															<FormattedMessage id='Update' />
														</Button>
													</Container>
												</Form.Item>
											</Form>
										</div>
									</div>
								</div>
							</div>
							{!user?.authEnabled ?
								<div className='card'>
									<div className='card-body'>
										<div className='row'>
											<div className='col-12'>
												<h4 className='card-title mb-4 font-size-20'><FormattedMessage id='TwoFactorAuth' /></h4>
											</div>
										</div>
										<div className='row'>
											<div className='col-4 text-center'>
												<h4 className='card-title mb-4 text-center'>1</h4>
												<p className='text-muted text-center font-size-16 font-weight-medium mt-1 mb-0'>
													<FormattedMessage id='InstallAuth' />
												</p>
												<a href='https://apps.apple.com/br/app/google-authenticator/id388497605' target='_blank'>
													<img src={AppStore} alt='App Store' className='mr-1' height='100' />
												</a>
												<a href='https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2' target='_blank'>
													<img src={GoogleStore} alt='user-image' className='mr-1' height='100' />
												</a>
											</div>
											<div className='col-4 text-center'>
												<h4 className='card-title mb-4 text-center'>2</h4>
												<p className='text-muted text-center font-size-16 font-weight-medium mt-1 mb-0'>
													<FormattedMessage id='ScanTheCode' />
												</p>
												<img src={qrCodeUrl} alt='QR_Code' className='mr-1' height='200' />
											</div>
											<div className='col-4'>
												<h4 className='card-title mb-4 text-center'>3</h4>
												<p className='text-muted text-center font-size-16 font-weight-medium mt-1 mb-0'>
													<FormattedMessage id='EnterSixDigitCode' />
												</p>
												<Form
													layout='vertical'
													form={form2}
													onFinish={authEnable}
													requiredMark={false}
													initialValues={{ token: '' }}
												>
													<Form.Item name='token' label={<FormattedMessage id='Token' />} rules={[{ required: true },]}>
														<Input />
													</Form.Item>
													<Form.Item>
														<Container>
															<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonSend' htmlType='submit'>
																<FormattedMessage id='Enable' />
															</Button>
														</Container>
													</Form.Item>
												</Form>
											</div>
										</div>
									</div>
								</div>
								: <div className='card'>
									<div className='card-body'>
										<div className='row'>
											<div className='col-12'>
												<h4 className='card-title mb-4 font-size-20'><FormattedMessage id='TwoFactorAuth' /></h4>
											</div>
										</div>
										<div className='row'>
											<div className='col-12 text-center'>
												<p className='text-muted text-center font-size-16 font-weight-medium mt-1 mb-0'>
													<FormattedMessage id='EnterSixDigitCode' />
												</p>
												<Form
													layout='vertical'
													form={form2}
													onFinish={authDisable}
													requiredMark={false}
													initialValues={{ token: '' }}
												>
													<Form.Item name='token' label={<FormattedMessage id='Token' />} rules={[{ required: true },]}>
														<Input />
													</Form.Item>
													<Form.Item>
														<Container>
															<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonSend' htmlType='submit'>
																<FormattedMessage id='Disable' />
															</Button>
														</Container>
													</Form.Item>
												</Form>
											</div>
										</div>
									</div>
								</div>
							}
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

export default Profile

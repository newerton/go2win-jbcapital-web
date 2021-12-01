import React from 'react'
import { Button, Form, Input } from 'antd'
import { ActionCreators } from 'mondvision-common'
import { ws } from '../../../functions/ws'
import { FormattedMessage } from 'react-intl'
import { useSelector } from 'react-redux'
import { IState } from '../../../models/state'
import { Redirect } from 'react-router-dom'
import RightBar from '../../../components/DRightbar'
import FooterDashboard from '../../../components/FooterDashboard'
import { Container } from '../../../styles/modules/form'

const Invite: React.FC = () => {

	const user = useSelector((state: IState) => state.user)

	const submit = (values: any) => {
		ws.send(ActionCreators.User.invite(values.email))
		form.resetFields()
	}

	const [form] = Form.useForm()

	if (user?.role !== 'admin' && user?.role !== 'broker') {
		return <Redirect to='/dashboard'></Redirect>
	}

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Invite' /></h4>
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
										<div className='col-12 text-center'>
											<Form
												form={form}
												layout='vertical'
												onFinish={submit}
												initialValues={{ email: '' }}
											>
												<Form.Item name='email' label={<FormattedMessage id='Email' />} rules={[{ type: 'email' }, { required: true, message: <FormattedMessage id='ErrorEmail' /> },]}>
													<Input />
												</Form.Item>
												<Form.Item>
													<Container>
														<Button className='btn btn-primary waves-effect mt-2 waves-light' id='buttonInvite' htmlType='submit'>
															<FormattedMessage id='Invite' />
														</Button>
													</Container>
												</Form.Item>
											</Form>
											<br />
											<br />
											<p className='text-muted font-weight-medium mt-1 mb-0'><FormattedMessage id='GeneratedLink' /></p>
											<p className='font-weight-medium mt-1 mb-0'>{user?.inviteLink}</p>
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

export default Invite

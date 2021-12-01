import React from 'react'
import { Button, Form, Input } from 'antd'
import { useSelector } from 'react-redux'
import { IState } from '../../../../models/state'
import { Container } from '../../../../styles/modules/form'
import FooterDashboard from '../../../../components/FooterDashboard'
import { ws } from '../../../../functions/ws'
import { ActionCreators } from 'mondvision-common'

const Suggestions: React.FC = () => {

	const { user } = useSelector((state: IState) => state)

	const sendSuggestion = async () => {
		const row = (await form.validateFields())
		if (user) {
			ws.send(ActionCreators.Register.message(user?.email, 'Broker Suggestion', row.comments))
		}
		form.resetFields()
	}

	const [form] = Form.useForm()

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'>Suggestions</h4>
								<div className='page-title-right'>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-12'>
											<Form
												layout='vertical'
												form={form}
												onFinish={sendSuggestion}
												initialValues={{ comments: '' }}
											>
												<Form.Item name='comments' label='Comments' rules={[{ required: true },]}>
													<Input.TextArea style={{ height: '200px' }}/>
												</Form.Item>
												<Form.Item>
													<Container>
														<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonSend' htmlType='submit'>
															Send
														</Button>
													</Container>
												</Form.Item>
											</Form>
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

export default Suggestions

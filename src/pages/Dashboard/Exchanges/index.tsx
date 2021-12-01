import { ActionCreators, IBotExchange } from 'mondvision-common'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import RightBar from '../../../components/DRightbar'
import { FormattedMessage } from 'react-intl'
import FooterDashboard from '../../../components/FooterDashboard'
import { ws } from '../../../functions/ws'
import { IState } from '../../../models/state'
import { Button, Form, Input, Space, Switch, Table, Tag } from 'antd'
import Column from 'antd/lib/table/Column'
import { v4 as uuid } from 'uuid'
import { Container } from '../../../styles/modules/form'
import { Redirect } from 'react-router'

const Exchanges: React.FC = () => {

	const { exchanges, botSelected } = useSelector((state: IState) => state)

	const [exchangeSelected, setExchangeSelected] = useState('')

	if (!botSelected) {
		return <Redirect to='/dashboard/bots' />
	}

	const selectExchange = (exchangeName: string): void => {
		setExchangeSelected(exchangeName)
	}

	const onToggleBot = ({ exchangeName }: { exchangeName: string }): void => {

		let status = false

		for (const e of exchanges) {
			if (e.name === exchangeName) {
				status = !e.active
			}
		}
		
		const exchangeUpdated: Partial<IBotExchange> = {
			name: exchangeName,
			active: status
		}
		ws.send(ActionCreators.Bot.updateExchange(botSelected!, exchangeUpdated))
	}

	const onUpdate = (values: any) => {

		if (values.passphrase) {
			const exchangeUpdated: Partial<IBotExchange> = {
				name: exchangeSelected,
				key: values.key,
				secret: values.secret,
				passphrase: values.passphrase,
			}
			ws.send(ActionCreators.Bot.updateExchange(botSelected!, exchangeUpdated))
		}
		else {
			const exchangeUpdated: Partial<IBotExchange> = {
				name: exchangeSelected,
				key: values.key,
				secret: values.secret,
			}
			ws.send(ActionCreators.Bot.updateExchange(botSelected!, exchangeUpdated))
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
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Exchanges' /></h4>
								<div className='page-title-right'>
									{/* <ol className='breadcrumb m-0'>
										<li className='breadcrumb-item active'>Depositar Crédito</li>
									</ol> */}
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-5'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-12'>
											<Table dataSource={exchanges}>
												<Column title={<FormattedMessage id='Name' />} dataIndex='name' key='name' />
												<Column
													title={<FormattedMessage id='Status' />}
													dataIndex='active'
													key='status'
													render={(tag: boolean) => {
														let color = ''
														if (!tag) {
															color = 'volcano'
														} else {
															color = 'green'
														}
														return (
															<Tag color={color} key={uuid()}>
																{tag ? <FormattedMessage id='Active' /> : <FormattedMessage id='Inactive' />}
															</Tag>
														)
													}}
												/>
												<Column
													title={<FormattedMessage id='OnOff' />}
													dataIndex='action'
													key='action'
													render={(text, record: any) => (
														<Space size='middle'>
															<div>
																<Switch
																	defaultChecked={record.active}
																	checked={record.active}
																	onChange={(e) => (e ? onToggleBot({ exchangeName: record.name }) : onToggleBot({ exchangeName: record.name }))}
																/>
															</div>
														</Space>
													)}
												/>
												<Column
													title={<FormattedMessage id='Keys' />}
													dataIndex='keys'
													key='keys'
													render={(text, record: any) => (
														// <Button className='btn btn-primary btn-block waves-effect waves-light' onClick={() => selectExchange(record.name)}>
														// 	<i className='mdi mdi-information m-0' style={{ fontSize: '10px' }}></i>
														// </Button>
														<button type='button' onClick={() => selectExchange(record.name)} className='btn header-item noti-icon waves-effect' data-toggle='fullscreen'>
															<i className='text-dark mdi mdi-arrow-right-drop-circle-outline m-0' style={{ fontSize: '30px' }}></i>
														</button>
													)}
												/>
											</Table>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className='col-xl-4'>
							{exchangeSelected !== '' ?
								<div className='card'>
									<div className='card-body'>
										<h4 className='card-title mb-4 font-size-20'>{exchangeSelected}</h4>
										<Form form={form} layout='vertical' initialValues={{ key: '', secret: '', passphrase: '' }}>
											<Form.Item name='key' label={<FormattedMessage id='Key' />} rules={[{ required: true, message: <FormattedMessage id='PleaseInputKey' /> },]}>
												<Input />
											</Form.Item>
											<Form.Item name='secret' label={<FormattedMessage id='Secret' />} rules={[{ required: true, message: <FormattedMessage id='PleaseInputSecret' /> },]}>
												<Input />
											</Form.Item>
											<Form.Item name='passphrase' label={<FormattedMessage id='Passphrase' />} rules={[{ required: false },]}>
												<Input />
											</Form.Item>
											<Form.Item className='mt-4'>
												<Container>
													<Button className='btn btn-primary btn-block waves-effect waves-light' id='buttonRegister'
														onClick={() => {
															form.validateFields().then(values => {
																form.resetFields()
																onUpdate(values)
															})
														}}>
														<FormattedMessage id='Update' />
													</Button>
												</Container>
											</Form.Item>
										</Form>
									</div>
								</div>
								: <div></div>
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

export default Exchanges
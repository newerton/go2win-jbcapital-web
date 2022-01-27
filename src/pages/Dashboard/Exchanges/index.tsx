import { ActionCreators, IBotExchange, sleep } from 'jbcapital-common'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { FormattedMessage } from 'react-intl'
import FooterDashboard from '../../../components/FooterDashboard'
import { ws } from '../../../functions/ws'
import { IState } from '../../../models/state'
import { Button, Form, Input, Space, Switch, Table, Tag } from 'antd'
import Column from 'antd/lib/table/Column'
import { v4 as uuid } from 'uuid'
import { Container } from '../../../styles/modules/form'
import { toast } from 'react-toastify'
import { Redirect } from 'react-router'

const Exchanges: React.FC = () => {

	const { user } = useSelector((state: IState) => state)

	const [exchangeSelected, setExchangeSelected] = useState('')
	const [binaryTokenSelected, setBinaryTokenSelected] = useState('')
	const [binarySetupBTC, setBinarySetupBTC] = useState(() => {
		if (user) {
			for (const e of user.exchanges) {
				if (e.name === 'binaryBTC') {
					return e.active
				}
			}
		}
		return false
	})
	const [binarySetupUSD, setBinarySetupUSD] = useState(() => {
		if (user) {
			for (const e of user.exchanges) {
				if (e.name === 'binaryUSD') {
					return e.active
				}
			}
		}
		return false
	})

	useEffect(() => {
		form.resetFields()
		if (user && user.exchanges) {
			for (const ex of user.exchanges) {
				if (ex.name === 'binaryBTC') {
					setBinarySetupBTC(ex.active)
				}
				if (ex.name === 'binaryUSD') {
					setBinarySetupUSD(ex.active)
				}
			}
		}
	}, [exchangeSelected, user])
	
	if (!user) {
		return <Redirect to='/login' />
	}

	const selectExchange = (exchangeName: string): void => {
		for (const e of user.exchanges) {
			if (e.name === exchangeName) {
				setBinaryTokenSelected(e.token)
			}
		}
		setExchangeSelected(exchangeName)
	}

	const onToggleBot = ({ exchangeName }: { exchangeName: string }): void => {

		let status = false

		for (const e of user.exchanges) {
			if (e.name === exchangeName) {
				status = !e.active
			}
		}
		
		const exchangeUpdated: Partial<IBotExchange> = {
			name: exchangeName,
			active: status
		}
		ws.send(ActionCreators.Bot.updateExchange(exchangeUpdated))
	}

	const onUpdate = async (values: any) => {

		const upButton = document.getElementById('buttonUpdateExchange') as HTMLButtonElement
		upButton.disabled = true

		if (values.token === binaryTokenSelected) {
			toast.error('Insira um token válido', {
				position: 'top-right',
				autoClose: 5000,
				hideProgressBar: false,
				closeOnClick: true,
				pauseOnHover: true,
				draggable: true,
				progress: undefined,
			})
			return
		}

		const exchangeUpdated: Partial<IBotExchange> = {
			name: exchangeSelected,
			token: values.token,
		}
		ws.send(ActionCreators.Bot.updateExchange(exchangeUpdated))
		setBinaryTokenSelected(values.token)

		await sleep('5s')
		upButton.disabled = false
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
						<div className='col-md-12 col-xl-7'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-12'>
											<Table dataSource={user.exchanges}>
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
						<div className='col-xl-5'>
							{exchangeSelected !== '' ?
								<div className='card'>
									<div className='card-body'>
										<h4 className='card-title mb-4 font-size-20'>{exchangeSelected}</h4>
										<Form form={form} layout='vertical' initialValues={{ token: binaryTokenSelected }}>
											<Form.Item name='token' label={<FormattedMessage id='TokenAPI' />} rules={[{ required: true, message: <FormattedMessage id='PleaseInputToken' /> },]}>
												<Input />
											</Form.Item>
											<Form.Item className='mt-4'>
												<Container>
													<Button className='btn btn-dark btn-block waves-effect waves-light' id='buttonUpdateExchange'
														onClick={() => {
															form.validateFields().then(values => {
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
					</div>
					{binarySetupBTC ?
						<div className='row'>
							<div className='col-12'>
								<div className='card'>
									<div className='card-body'>
										<div className='row'>
											<div className='col-12'>
												<div className='text-center'>
													<div className='mt-3 '>
														<p className='text-body'><FormattedMessage id='ExchangesBTCSetupSuccess' /></p>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						: <div></div>
					}
					{binarySetupUSD ?
						<div className='row'>
							<div className='col-12'>
								<div className='card'>
									<div className='card-body'>
										<div className='row'>
											<div className='col-12'>
												<div className='text-center'>
													<div className='mt-3 '>
														<p className='text-body'><FormattedMessage id='ExchangesUSDSetupSuccess' /></p>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						: <div></div>
					}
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
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import FooterDashboard from '../../../components/FooterDashboard'
import { IState } from '../../../models/state'
import { Button, Form, InputNumber, Switch, Table, Tag } from 'antd'
import Column from 'antd/lib/table/Column'
import { FormattedMessage } from 'react-intl'
import StrategyDetails from '../../../components/StrategyDetails'
import { Container } from '../../../styles/modules/form'
import { ActionCreators, IStrategy } from 'mondvision-common'
import { ws } from '../../../functions/ws'
import { Redirect } from 'react-router'
import { v4 as uuid } from 'uuid'

const Cryptocurrencies: React.FC = () => {

	const { cryptocurrencies, cryptoSelected, strSelected, botSelected } = useSelector((state: IState) => state)

	const dispatch = useDispatch()

	interface cryptoArr {
		name: string
	}
	const cryptoArray: cryptoArr[] = []
	for (const c of cryptocurrencies) {
		cryptoArray.push({ name: c.name })
	}

	interface strArr {
		name: string
	}
	const strArray: strArr[] = []
	strArray.push({ name: 'latWAvgPrice' })
	strArray.push({ name: 'marketMaker' })
	strArray.push({ name: 'arbitrage' })
	strArray.push({ name: 'supResChannels' })

	const selectCrypto = (cryptoName: string): void => {
		for (const c of cryptocurrencies) {
			if (c.name === cryptoName) {
				dispatch({ type: 'cryptoSelected.Change', cryptoSelected: c })
				if (strSelected) {
					if (strSelected.name === 'arbitrage') {
						dispatch({ type: 'strSelected.Change', strSelected: c.strategies.arbitrage })
					}
					if (strSelected.name === 'marketMaker') {
						dispatch({ type: 'strSelected.Change', strSelected: c.strategies.marketMaker })
					}
					if (strSelected.name === 'latWAvgPrice') {
						dispatch({ type: 'strSelected.Change', strSelected: c.strategies.latWAvgPrice })
					}
					if (strSelected.name === 'supResChannels') {
						dispatch({ type: 'strSelected.Change', strSelected: c.strategies.supResChannels })
					}
				}
			}
		}
	}
	const selectStr = (strName: string): void => {
		for (const c of cryptocurrencies) {
			if (strName === 'arbitrage') {
				dispatch({ type: 'strSelected.Change', strSelected: cryptoSelected?.strategies.arbitrage })
			}
			if (strName === 'marketMaker') {
				dispatch({ type: 'strSelected.Change', strSelected: cryptoSelected?.strategies.marketMaker })
			}
			if (strName === 'latWAvgPrice') {
				dispatch({ type: 'strSelected.Change', strSelected: cryptoSelected?.strategies.latWAvgPrice })
			}
			if (strName === 'supResChannels') {
				dispatch({ type: 'strSelected.Change', strSelected: cryptoSelected?.strategies.supResChannels })
			}
		}
	}
	useEffect(() => {
		formStr.resetFields()
	}, [cryptoSelected, strSelected])

	if (!botSelected) {
		return <Redirect to='/dashboard/bots' />
	}

	const [formStr] = Form.useForm()

	const updateMain = (values: any) => {
		if (strSelected && cryptoSelected) {
			const strategyUpdated: Partial<IStrategy> = {
				name: strSelected.name,
				profit: values.profit / 100,
				limitMaxLoss: values.limitMaxLoss,
				usdMaxAmount: values.usdMaxAmount,
				minUsdAmount: values.minUsdAmount,
			}
			ws.send(ActionCreators.Bot.updateStrategy(botSelected!, strategyUpdated, cryptoSelected.cryptocurrencyId))
		}
	}

	const updateStatus = (): void => {
		if (strSelected && cryptoSelected) {
			const status = !strSelected.active
			const strategyUpdated: Partial<IStrategy> = {
				name: strSelected.name,
				active: status
			}
			ws.send(ActionCreators.Bot.updateStrategy(botSelected!, strategyUpdated, cryptoSelected.cryptocurrencyId))
		}
	}

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='CryptoCurrencies' /></h4>
								<div className='page-title-right'>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-3'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-12'>
											<Table dataSource={cryptoArray}>
												<Column title={<FormattedMessage id='Cryptocurrencies' />} dataIndex='name' key='name' />
												<Column
													title='Setup'
													dataIndex='keys'
													key='keys'
													render={(text, record: any) => (
														<button type='button' onClick={() => selectCrypto(record.name)} className='btn header-item noti-icon waves-effect'>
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
						<div className='col-md-12 col-xl-3'>
							{cryptoSelected ?
								<div className='card'>
									<div className='card-body'>
										<div className='row'>
											<div className='col-12'>
												<Table dataSource={strArray}>
													<Column title={<FormattedMessage id='Setup' />} dataIndex='name' key='name' />
													<Column
														title={<FormattedMessage id='Setup' />}
														dataIndex='keys'
														key='keys'
														render={(text, record: any) => (
															<button type='button' onClick={() => selectStr(record.name)} className='btn header-item noti-icon waves-effect'>
																<i className='text-dark mdi mdi-arrow-right-drop-circle-outline m-0' style={{ fontSize: '30px' }}></i>
															</button>
														)}
													/>
												</Table>
											</div>
										</div>
									</div>
								</div>
								: <div></div>
							}
						</div>
						<div className='col-md-12 col-xl-6'>
							{cryptoSelected && strSelected ?
								<div>
									<div className='card'>
										<div className='card-body'>
											<h4 className='card-title mb-1 text-center font-size-24'>{cryptoSelected.name}</h4>
										</div>
									</div>
									<div className='card'>
										<div className='card-body'>
											<div className='row'>
												<div className='col-6'>
													<h4 className='card-title mb-4 font-weight-medium font-size-24'>{strSelected.name}</h4>
												</div>
												<div className='col-3'>
													{strSelected.active ?
														<Tag color={'green'} key={uuid()}><FormattedMessage id='Active' /></Tag>
														: <Tag color={'volcano'} key={uuid()}><FormattedMessage id='Inactive' /></Tag>
													}
												</div>
												<div className='col-3'>
													{strSelected ?
														<Switch
															defaultChecked={strSelected.active}
															checked={strSelected.active}
															onChange={updateStatus}
														/>
														: <div></div>
													}
												</div>
											</div>
											<Form
												layout='horizontal'
												form={formStr}
												onFinish={updateMain}
												initialValues={{ profit: strSelected.profit * 100, limitMaxLoss: strSelected.limitMaxLoss, usdMaxAmount: strSelected.usdMaxAmount, minUsdAmount: strSelected.minUsdAmount }}
												className='form-horizontal'
												requiredMark={false}>
												<Form.Item name='profit' label={<FormattedMessage id='Profit' />} rules={[{ required: true, message: <FormattedMessage id='ErrorProfit' /> }, { type: 'number', min: 0.01, max: 100, message: <FormattedMessage id='ErrorWrongProfit' /> }]}>
													<InputNumber formatter={value => `${value} %`} />
												</Form.Item>
												{/* <Form.Item name='limitMaxLoss' label='Limit Max Loss' rules={[{ required: true },]}>
													<InputNumber style={{ width: 350 }} />
												</Form.Item> */}
												<Form.Item name='usdMaxAmount' label={<FormattedMessage id='MaxUSDAmount' />} rules={[{ required: true },]}>
													<InputNumber />
												</Form.Item>
												<Form.Item name='minUsdAmount' label={<FormattedMessage id='MinUSDAmount' />} rules={[{ required: true }, { type: 'number', min: 10, message: <FormattedMessage id='ErrorInputNotNumberMin10' /> }]}>
													<InputNumber />
												</Form.Item>
												<Form.Item>
													<Container>
														<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonRegister' htmlType='submit'>
															<FormattedMessage id='UpdateMainProperties' />
														</Button>
													</Container>
												</Form.Item>
											</Form>
											{strSelected.exchanges ?
												<StrategyDetails />
												: <div></div>
											}
										</div>
									</div>
								</div>
								: <div></div>
							}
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

export default Cryptocurrencies
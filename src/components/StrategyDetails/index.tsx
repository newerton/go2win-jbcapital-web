import { ActionCreators, IStrategy, IStrategyExchange } from 'mondvision-common'
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Button, Form, Input, InputNumber, Select, Switch } from 'antd'
import { IState } from '../../models/state'
import { Container } from '../../styles/modules/form'
import { ws } from '../../functions/ws'

const StrategyDetails: React.FC = () => {

	const { exchanges, cryptoSelected, strSelected, botSelected } = useSelector((state: IState) => state)

	useEffect(() => {
		formEx0.resetFields()
		formEx1.resetFields()
		formEx2.resetFields()
		formEx3.resetFields()
		formEx4.resetFields()
		formEx5.resetFields()
		formEx6.resetFields()
	}, [cryptoSelected, strSelected])

	const [formEx0] = Form.useForm()
	const [formEx1] = Form.useForm()
	const [formEx2] = Form.useForm()
	const [formEx3] = Form.useForm()
	const [formEx4] = Form.useForm()
	const [formEx5] = Form.useForm()
	const [formEx6] = Form.useForm()

	const updateExchanges = (values: any) => {
		if (strSelected && cryptoSelected) {
			const exchange: IStrategyExchange = values
			const exchanges: IStrategyExchange[] =[]
			for (const exs of strSelected.exchanges) {
				if (exs.name !== exchange.name) {
					exchanges.push(exs)
				}
			}
			exchanges.push(exchange)
			const strategyUpdated: Partial<IStrategy> = {
				name: strSelected.name,
				exchanges,
			}
			ws.send(ActionCreators.Bot.updateStrategyExchanges(botSelected!, strategyUpdated, cryptoSelected.cryptocurrencyId))
		}
	}
		
	return (
		<>
			{cryptoSelected && strSelected && strSelected.exchanges.length > 0 ?
				<div>
					<hr />
					<p className='mt-3 font-size-20 font-weight-medium'>{strSelected.exchanges[0].name.toUpperCase()}</p>
					<Form
						form={formEx0}
						onFinish={updateExchanges}
						layout='horizontal'
						initialValues={{
						cancelPendingOrderVarPrice: strSelected.exchanges[0].cancelPendingOrderVarPrice,
						movePriceToEnter: strSelected.exchanges[0].movePriceToEnter,
						useAvgPrice: strSelected.exchanges[0].useAvgPrice,
						qtdAvgPriceOrders: strSelected.exchanges[0].qtdAvgPriceOrders,
						varInsertAvgPrice: strSelected.exchanges[0].varInsertAvgPrice,
						runInFuturesMarket: strSelected.exchanges[0].runInFuturesMarket,
						executionSide: strSelected.exchanges[0].executionSide,
						differentAmtInAvgPrice: strSelected.exchanges[0].differentAmtInAvgPrice,
						differentPercentageInAvgPrice: strSelected.exchanges[0].differentPercentageInAvgPrice,
						fee: strSelected.exchanges[0].fee,
						buyType: strSelected.exchanges[0].buyType,
						sellType: strSelected.exchanges[0].sellType,
						name: strSelected.exchanges[0].name,
						}}
						className='form-horizontal'
						requiredMark={false}>
						<Form.Item className='m-0' name='name'>
						</Form.Item>
						<Form.Item name='cancelPendingOrderVarPrice' label='Variação Cancelar Ordem Pendente'>
							<InputNumber />
						</Form.Item>
						<Form.Item name='movePriceToEnter' label='Variação de Preço para Entrada'>
							<InputNumber />
						</Form.Item>
						<Form.Item name='executionSide' label='Entradas'>
							<Select>
								<Select.Option value='buy'>Buy</Select.Option>
								<Select.Option value='sell'>Sell</Select.Option>
								<Select.Option value='both'>Both</Select.Option>
							</Select>
						</Form.Item>
						<Form.Item name='useAvgPrice' label='Preço Médio'>
							<Switch defaultChecked={strSelected.exchanges[0].useAvgPrice} />
						</Form.Item>
						<Form.Item name='qtdAvgPriceOrders' label='Quantidade de Entradas - Preço Médio'>
							<InputNumber />
						</Form.Item>
						<Form.Item name='varInsertAvgPrice' label='Variação para Entrada - Preço Médio'>
							<InputNumber />
						</Form.Item>
						<Form.Item name='differentAmtInAvgPrice' label='Valor de Entrada Diferente - Preço Médio'>
							<Switch defaultChecked={strSelected.exchanges[0].differentAmtInAvgPrice} />
						</Form.Item>
						<Form.Item name='differentPercentageInAvgPrice' label='Valor de Entrada Diferente (multiplicador de 1 a 3)'>
							<InputNumber />
						</Form.Item>
						<Form.Item name='runInFuturesMarket' label='Mercado Futuros'>
							<Switch defaultChecked={strSelected.exchanges[0].runInFuturesMarket} />
						</Form.Item>
						<Form.Item name='fee' label='Taxa na Exchange'>
							<InputNumber />
						</Form.Item>
						<Form.Item name='buyType' label='Ordem Buy'>
							<Select>
								<Select.Option value='limit'>Limit</Select.Option>
								<Select.Option value='market'>Market</Select.Option>
							</Select>
						</Form.Item>
						<Form.Item name='sellType' label='Ordem Sell'>
							<Select>
								<Select.Option value='limit'>Limit</Select.Option>
								<Select.Option value='market'>Market</Select.Option>
							</Select>
						</Form.Item>
						<Form.Item>
							<Container>
								<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonRegister'
								htmlType='submit'>
									Update exchange {strSelected.exchanges[0].name}
								</Button>
							</Container>
						</Form.Item>
					</Form>
					{cryptoSelected && strSelected && strSelected.exchanges.length > 1 ?
						<div>
							<hr />
							<p className='mt-3 font-size-20 font-weight-medium'>{strSelected.exchanges[1].name.toUpperCase()}</p>
							<Form
								form={formEx1}
								onFinish={updateExchanges}
								layout='horizontal'
								initialValues={{
								cancelPendingOrderVarPrice: strSelected.exchanges[1].cancelPendingOrderVarPrice,
								movePriceToEnter: strSelected.exchanges[1].movePriceToEnter,
								useAvgPrice: strSelected.exchanges[1].useAvgPrice,
								qtdAvgPriceOrders: strSelected.exchanges[1].qtdAvgPriceOrders,
								varInsertAvgPrice: strSelected.exchanges[1].varInsertAvgPrice,
								runInFuturesMarket: strSelected.exchanges[1].runInFuturesMarket,
								executionSide: strSelected.exchanges[1].executionSide,
								differentAmtInAvgPrice: strSelected.exchanges[1].differentAmtInAvgPrice,
								differentPercentageInAvgPrice: strSelected.exchanges[1].differentPercentageInAvgPrice,
								fee: strSelected.exchanges[1].fee,
								buyType: strSelected.exchanges[1].buyType,
								sellType: strSelected.exchanges[1].sellType,
								name: strSelected.exchanges[1].name,
								}}
								className='form-horizontal'
								requiredMark={false}>
								<Form.Item className='m-0' name='name'>
								</Form.Item>
								<Form.Item name='cancelPendingOrderVarPrice' label='Variação Cancelar Ordem Pendente'>
									<InputNumber />
								</Form.Item>
								<Form.Item name='movePriceToEnter' label='Variação de Preço para Entrada'>
									<InputNumber />
								</Form.Item>
								<Form.Item name='executionSide' label='Entradas'>
									<Select>
										<Select.Option value='buy'>Buy</Select.Option>
										<Select.Option value='sell'>Sell</Select.Option>
										<Select.Option value='both'>Both</Select.Option>
									</Select>
								</Form.Item>
								<Form.Item name='useAvgPrice' label='Preço Médio'>
									<Switch defaultChecked={strSelected.exchanges[1].useAvgPrice} />
								</Form.Item>
								<Form.Item name='qtdAvgPriceOrders' label='Quantidade de Entradas - Preço Médio'>
									<InputNumber />
								</Form.Item>
								<Form.Item name='varInsertAvgPrice' label='Variação para Entrada - Preço Médio'>
									<InputNumber />
								</Form.Item>
								<Form.Item name='differentAmtInAvgPrice' label='Valor de Entrada Diferente - Preço Médio'>
									<Switch defaultChecked={strSelected.exchanges[1].differentAmtInAvgPrice} />
								</Form.Item>
								<Form.Item name='differentPercentageInAvgPrice' label='Valor de Entrada Diferente (multiplicador de 1 a 3)'>
									<InputNumber />
								</Form.Item>
								<Form.Item name='runInFuturesMarket' label='Mercado Futuros'>
									<Switch defaultChecked={strSelected.exchanges[1].runInFuturesMarket} />
								</Form.Item>
								<Form.Item name='fee' label='Taxa na Exchange'>
									<InputNumber />
								</Form.Item>
								<Form.Item name='buyType' label='Ordem Buy'>
									<Select>
										<Select.Option value='limit'>Limit</Select.Option>
										<Select.Option value='market'>Market</Select.Option>
									</Select>
								</Form.Item>
								<Form.Item name='sellType' label='Ordem Sell'>
									<Select>
										<Select.Option value='limit'>Limit</Select.Option>
										<Select.Option value='market'>Market</Select.Option>
									</Select>
								</Form.Item>
								<Form.Item>
									<Container>
										<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonRegister'
										htmlType='submit'>
											Update exchange {strSelected.exchanges[1].name}
										</Button>
									</Container>
								</Form.Item>
							</Form>
							{cryptoSelected && strSelected && strSelected.exchanges.length > 2 ?
								<div>
									<hr />
									<p className='mt-3 font-size-20 font-weight-medium'>{strSelected.exchanges[2].name.toUpperCase()}</p>
									<Form
										form={formEx2}
										layout='horizontal'
										onFinish={updateExchanges}
										initialValues={{
										cancelPendingOrderVarPrice: strSelected.exchanges[2].cancelPendingOrderVarPrice,
										movePriceToEnter: strSelected.exchanges[2].movePriceToEnter,
										useAvgPrice: strSelected.exchanges[2].useAvgPrice,
										qtdAvgPriceOrders: strSelected.exchanges[2].qtdAvgPriceOrders,
										varInsertAvgPrice: strSelected.exchanges[2].varInsertAvgPrice,
										runInFuturesMarket: strSelected.exchanges[2].runInFuturesMarket,
										executionSide: strSelected.exchanges[2].executionSide,
										differentAmtInAvgPrice: strSelected.exchanges[2].differentAmtInAvgPrice,
										differentPercentageInAvgPrice: strSelected.exchanges[2].differentPercentageInAvgPrice,
										fee: strSelected.exchanges[2].fee,
										buyType: strSelected.exchanges[2].buyType,
										sellType: strSelected.exchanges[2].sellType,
										name: strSelected.exchanges[2].name,
										}}
										className='form-horizontal'
										requiredMark={false}>
										<Form.Item className='m-0' name='name'>
										</Form.Item>
										<Form.Item name='cancelPendingOrderVarPrice' label='Variação Cancelar Ordem Pendente'>
											<InputNumber />
										</Form.Item>
										<Form.Item name='movePriceToEnter' label='Variação de Preço para Entrada'>
											<InputNumber />
										</Form.Item>
										<Form.Item name='executionSide' label='Entradas'>
											<Select>
												<Select.Option value='buy'>Buy</Select.Option>
												<Select.Option value='sell'>Sell</Select.Option>
												<Select.Option value='both'>Both</Select.Option>
											</Select>
										</Form.Item>
										<Form.Item name='useAvgPrice' label='Preço Médio'>
											<Switch defaultChecked={strSelected.exchanges[2].useAvgPrice} />
										</Form.Item>
										<Form.Item name='qtdAvgPriceOrders' label='Quantidade de Entradas - Preço Médio'>
											<InputNumber />
										</Form.Item>
										<Form.Item name='varInsertAvgPrice' label='Variação para Entrada - Preço Médio'>
											<InputNumber />
										</Form.Item>
										<Form.Item name='differentAmtInAvgPrice' label='Valor de Entrada Diferente - Preço Médio'>
											<Switch defaultChecked={strSelected.exchanges[2].differentAmtInAvgPrice} />
										</Form.Item>
										<Form.Item name='differentPercentageInAvgPrice' label='Valor de Entrada Diferente (multiplicador de 1 a 3)'>
											<InputNumber />
										</Form.Item>
										<Form.Item name='runInFuturesMarket' label='Mercado Futuros'>
											<Switch defaultChecked={strSelected.exchanges[2].runInFuturesMarket} />
										</Form.Item>
										<Form.Item name='fee' label='Taxa na Exchange'>
											<InputNumber />
										</Form.Item>
										<Form.Item name='buyType' label='Ordem Buy'>
											<Select>
												<Select.Option value='limit'>Limit</Select.Option>
												<Select.Option value='market'>Market</Select.Option>
											</Select>
										</Form.Item>
										<Form.Item name='sellType' label='Ordem Sell'>
											<Select>
												<Select.Option value='limit'>Limit</Select.Option>
												<Select.Option value='market'>Market</Select.Option>
											</Select>
										</Form.Item>
										<Form.Item>
											<Container>
												<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonRegister'
												htmlType='submit'>
													Update exchange {strSelected.exchanges[2].name}
												</Button>
											</Container>
										</Form.Item>
									</Form>
									{cryptoSelected && strSelected && strSelected.exchanges.length > 3 ?
										<div>
											<hr />
											<p className='mt-3 font-size-20 font-weight-medium'>{strSelected.exchanges[3].name.toUpperCase()}</p>
											<Form
												form={formEx3}
												onFinish={updateExchanges}
												layout='horizontal'
												initialValues={{
												cancelPendingOrderVarPrice: strSelected.exchanges[3].cancelPendingOrderVarPrice,
												movePriceToEnter: strSelected.exchanges[3].movePriceToEnter,
												useAvgPrice: strSelected.exchanges[3].useAvgPrice,
												qtdAvgPriceOrders: strSelected.exchanges[3].qtdAvgPriceOrders,
												varInsertAvgPrice: strSelected.exchanges[3].varInsertAvgPrice,
												runInFuturesMarket: strSelected.exchanges[3].runInFuturesMarket,
												executionSide: strSelected.exchanges[3].executionSide,
												differentAmtInAvgPrice: strSelected.exchanges[3].differentAmtInAvgPrice,
												differentPercentageInAvgPrice: strSelected.exchanges[3].differentPercentageInAvgPrice,
												fee: strSelected.exchanges[3].fee,
												buyType: strSelected.exchanges[3].buyType,
												sellType: strSelected.exchanges[3].sellType,
												name: strSelected.exchanges[3].name,
												}}
												className='form-horizontal'
												requiredMark={false}>
												<Form.Item className='m-0' name='name'>
												</Form.Item>
												<Form.Item name='cancelPendingOrderVarPrice' label='Variação Cancelar Ordem Pendente'>
													<InputNumber />
												</Form.Item>
												<Form.Item name='movePriceToEnter' label='Variação de Preço para Entrada'>
													<InputNumber />
												</Form.Item>
												<Form.Item name='executionSide' label='Entradas'>
													<Select>
														<Select.Option value='buy'>Buy</Select.Option>
														<Select.Option value='sell'>Sell</Select.Option>
														<Select.Option value='both'>Both</Select.Option>
													</Select>
												</Form.Item>
												<Form.Item name='useAvgPrice' label='Preço Médio'>
													<Switch defaultChecked={strSelected.exchanges[3].useAvgPrice} />
												</Form.Item>
												<Form.Item name='qtdAvgPriceOrders' label='Quantidade de Entradas - Preço Médio'>
													<InputNumber />
												</Form.Item>
												<Form.Item name='varInsertAvgPrice' label='Variação para Entrada - Preço Médio'>
													<InputNumber />
												</Form.Item>
												<Form.Item name='differentAmtInAvgPrice' label='Valor de Entrada Diferente - Preço Médio'>
													<Switch defaultChecked={strSelected.exchanges[3].differentAmtInAvgPrice} />
												</Form.Item>
												<Form.Item name='differentPercentageInAvgPrice' label='Valor de Entrada Diferente (multiplicador de 1 a 3)'>
													<InputNumber />
												</Form.Item>
												<Form.Item name='runInFuturesMarket' label='Mercado Futuros'>
													<Switch defaultChecked={strSelected.exchanges[3].runInFuturesMarket} />
												</Form.Item>
												<Form.Item name='fee' label='Taxa na Exchange'>
													<InputNumber />
												</Form.Item>
												<Form.Item name='buyType' label='Ordem Buy'>
													<Select>
														<Select.Option value='limit'>Limit</Select.Option>
														<Select.Option value='market'>Market</Select.Option>
													</Select>
												</Form.Item>
												<Form.Item name='sellType' label='Ordem Sell'>
													<Select>
														<Select.Option value='limit'>Limit</Select.Option>
														<Select.Option value='market'>Market</Select.Option>
													</Select>
												</Form.Item>
												<Form.Item>
													<Container>
														<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonRegister'
														htmlType='submit'>
															Update exchange {strSelected.exchanges[3].name}
														</Button>
													</Container>
												</Form.Item>
											</Form>
											{cryptoSelected && strSelected && strSelected.exchanges.length > 4 ?
												<div>
													<hr />
													<p className='mt-3 font-size-20 font-weight-medium'>{strSelected.exchanges[4].name.toUpperCase()}</p>
													<Form
														form={formEx4}
														onFinish={updateExchanges}
														layout='horizontal'
														initialValues={{
														cancelPendingOrderVarPrice: strSelected.exchanges[4].cancelPendingOrderVarPrice,
														movePriceToEnter: strSelected.exchanges[4].movePriceToEnter,
														useAvgPrice: strSelected.exchanges[4].useAvgPrice,
														qtdAvgPriceOrders: strSelected.exchanges[4].qtdAvgPriceOrders,
														varInsertAvgPrice: strSelected.exchanges[4].varInsertAvgPrice,
														runInFuturesMarket: strSelected.exchanges[4].runInFuturesMarket,
														executionSide: strSelected.exchanges[4].executionSide,
														differentAmtInAvgPrice: strSelected.exchanges[4].differentAmtInAvgPrice,
														differentPercentageInAvgPrice: strSelected.exchanges[4].differentPercentageInAvgPrice,
														fee: strSelected.exchanges[4].fee,
														buyType: strSelected.exchanges[4].buyType,
														sellType: strSelected.exchanges[4].sellType,
														name: strSelected.exchanges[4].name,
														}}
														className='form-horizontal'
														requiredMark={false}>
														<Form.Item className='m-0' name='name'>
														</Form.Item>
														<Form.Item name='cancelPendingOrderVarPrice' label='Variação Cancelar Ordem Pendente'>
															<InputNumber />
														</Form.Item>
														<Form.Item name='movePriceToEnter' label='Variação de Preço para Entrada'>
															<InputNumber />
														</Form.Item>
														<Form.Item name='executionSide' label='Entradas'>
															<Select>
																<Select.Option value='buy'>Buy</Select.Option>
																<Select.Option value='sell'>Sell</Select.Option>
																<Select.Option value='both'>Both</Select.Option>
															</Select>
														</Form.Item>
														<Form.Item name='useAvgPrice' label='Preço Médio'>
															<Switch defaultChecked={strSelected.exchanges[4].useAvgPrice} />
														</Form.Item>
														<Form.Item name='qtdAvgPriceOrders' label='Quantidade de Entradas - Preço Médio'>
															<InputNumber />
														</Form.Item>
														<Form.Item name='varInsertAvgPrice' label='Variação para Entrada - Preço Médio'>
															<InputNumber />
														</Form.Item>
														<Form.Item name='differentAmtInAvgPrice' label='Valor de Entrada Diferente - Preço Médio'>
															<Switch defaultChecked={strSelected.exchanges[4].differentAmtInAvgPrice} />
														</Form.Item>
														<Form.Item name='differentPercentageInAvgPrice' label='Valor de Entrada Diferente (multiplicador de 1 a 3)'>
															<InputNumber />
														</Form.Item>
														<Form.Item name='runInFuturesMarket' label='Mercado Futuros'>
															<Switch defaultChecked={strSelected.exchanges[4].runInFuturesMarket} />
														</Form.Item>
														<Form.Item name='fee' label='Taxa na Exchange'>
															<InputNumber />
														</Form.Item>
														<Form.Item name='buyType' label='Ordem Buy'>
															<Select>
																<Select.Option value='limit'>Limit</Select.Option>
																<Select.Option value='market'>Market</Select.Option>
															</Select>
														</Form.Item>
														<Form.Item name='sellType' label='Ordem Sell'>
															<Select>
																<Select.Option value='limit'>Limit</Select.Option>
																<Select.Option value='market'>Market</Select.Option>
															</Select>
														</Form.Item>
														<Form.Item>
															<Container>
																<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonRegister'
																htmlType='submit'>
																	Update exchange {strSelected.exchanges[4].name}
																</Button>
															</Container>
														</Form.Item>
													</Form>
													{cryptoSelected && strSelected && strSelected.exchanges.length > 5 ?
														<div>
															<hr />
															<p className='mt-3 font-size-20 font-weight-medium'>{strSelected.exchanges[5].name.toUpperCase()}</p>
															<Form
																form={formEx5}
																onFinish={updateExchanges}
																layout='horizontal'
																initialValues={{
																cancelPendingOrderVarPrice: strSelected.exchanges[5].cancelPendingOrderVarPrice,
																movePriceToEnter: strSelected.exchanges[5].movePriceToEnter,
																useAvgPrice: strSelected.exchanges[5].useAvgPrice,
																qtdAvgPriceOrders: strSelected.exchanges[5].qtdAvgPriceOrders,
																varInsertAvgPrice: strSelected.exchanges[5].varInsertAvgPrice,
																runInFuturesMarket: strSelected.exchanges[5].runInFuturesMarket,
																executionSide: strSelected.exchanges[5].executionSide,
																differentAmtInAvgPrice: strSelected.exchanges[5].differentAmtInAvgPrice,
																differentPercentageInAvgPrice: strSelected.exchanges[5].differentPercentageInAvgPrice,
																fee: strSelected.exchanges[5].fee,
																buyType: strSelected.exchanges[5].buyType,
																sellType: strSelected.exchanges[5].sellType,
																name: strSelected.exchanges[5].name,
																}}
																className='form-horizontal'
																requiredMark={false}>
																<Form.Item className='m-0' name='name'>
																</Form.Item>
																<Form.Item name='cancelPendingOrderVarPrice' label='Variação Cancelar Ordem Pendente'>
																	<InputNumber />
																</Form.Item>
																<Form.Item name='movePriceToEnter' label='Variação de Preço para Entrada'>
																	<InputNumber />
																</Form.Item>
																<Form.Item name='executionSide' label='Entradas'>
																	<Select>
																		<Select.Option value='buy'>Buy</Select.Option>
																		<Select.Option value='sell'>Sell</Select.Option>
																		<Select.Option value='both'>Both</Select.Option>
																	</Select>
																</Form.Item>
																<Form.Item name='useAvgPrice' label='Preço Médio'>
																	<Switch defaultChecked={strSelected.exchanges[5].useAvgPrice} />
																</Form.Item>
																<Form.Item name='qtdAvgPriceOrders' label='Quantidade de Entradas - Preço Médio'>
																	<InputNumber />
																</Form.Item>
																<Form.Item name='varInsertAvgPrice' label='Variação para Entrada - Preço Médio'>
																	<InputNumber />
																</Form.Item>
																<Form.Item name='differentAmtInAvgPrice' label='Valor de Entrada Diferente - Preço Médio'>
																	<Switch defaultChecked={strSelected.exchanges[5].differentAmtInAvgPrice} />
																</Form.Item>
																<Form.Item name='differentPercentageInAvgPrice' label='Valor de Entrada Diferente (multiplicador de 1 a 3)'>
																	<InputNumber />
																</Form.Item>
																<Form.Item name='runInFuturesMarket' label='Mercado Futuros'>
																	<Switch defaultChecked={strSelected.exchanges[5].runInFuturesMarket} />
																</Form.Item>
																<Form.Item name='fee' label='Taxa na Exchange'>
																	<InputNumber />
																</Form.Item>
																<Form.Item name='buyType' label='Ordem Buy'>
																	<Select>
																		<Select.Option value='limit'>Limit</Select.Option>
																		<Select.Option value='market'>Market</Select.Option>
																	</Select>
																</Form.Item>
																<Form.Item name='sellType' label='Ordem Sell'>
																	<Select>
																		<Select.Option value='limit'>Limit</Select.Option>
																		<Select.Option value='market'>Market</Select.Option>
																	</Select>
																</Form.Item>
																<Form.Item>
																	<Container>
																		<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonRegister'
																		htmlType='submit'>
																			Update exchange {strSelected.exchanges[5].name}
																		</Button>
																	</Container>
																</Form.Item>
															</Form>
															{cryptoSelected && strSelected && strSelected.exchanges.length > 6 ?
																<div>
																	<hr />
																	<p className='mt-3 font-size-20 font-weight-medium'>{strSelected.exchanges[6].name.toUpperCase()}</p>
																	<Form
																		form={formEx6}
																		onFinish={updateExchanges}
																		layout='horizontal'
																		initialValues={{
																		cancelPendingOrderVarPrice: strSelected.exchanges[6].cancelPendingOrderVarPrice,
																		movePriceToEnter: strSelected.exchanges[6].movePriceToEnter,
																		useAvgPrice: strSelected.exchanges[6].useAvgPrice,
																		qtdAvgPriceOrders: strSelected.exchanges[6].qtdAvgPriceOrders,
																		varInsertAvgPrice: strSelected.exchanges[6].varInsertAvgPrice,
																		runInFuturesMarket: strSelected.exchanges[6].runInFuturesMarket,
																		executionSide: strSelected.exchanges[6].executionSide,
																		differentAmtInAvgPrice: strSelected.exchanges[6].differentAmtInAvgPrice,
																		differentPercentageInAvgPrice: strSelected.exchanges[6].differentPercentageInAvgPrice,
																		fee: strSelected.exchanges[6].fee,
																		buyType: strSelected.exchanges[6].buyType,
																		sellType: strSelected.exchanges[6].sellType,
																		name: strSelected.exchanges[6].name,
																		}}
																		className='form-horizontal'
																		requiredMark={false}>
																		<Form.Item className='m-0' name='name'>
																		</Form.Item>
																		<Form.Item name='cancelPendingOrderVarPrice' label='Variação Cancelar Ordem Pendente'>
																			<InputNumber />
																		</Form.Item>
																		<Form.Item name='movePriceToEnter' label='Variação de Preço para Entrada'>
																			<InputNumber />
																		</Form.Item>
																		<Form.Item name='executionSide' label='Entradas'>
																			<Select>
																				<Select.Option value='buy'>Buy</Select.Option>
																				<Select.Option value='sell'>Sell</Select.Option>
																				<Select.Option value='both'>Both</Select.Option>
																			</Select>
																		</Form.Item>
																		<Form.Item name='useAvgPrice' label='Preço Médio'>
																			<Switch defaultChecked={strSelected.exchanges[6].useAvgPrice} />
																		</Form.Item>
																		<Form.Item name='qtdAvgPriceOrders' label='Quantidade de Entradas - Preço Médio'>
																			<InputNumber />
																		</Form.Item>
																		<Form.Item name='varInsertAvgPrice' label='Variação para Entrada - Preço Médio'>
																			<InputNumber />
																		</Form.Item>
																		<Form.Item name='differentAmtInAvgPrice' label='Valor de Entrada Diferente - Preço Médio'>
																			<Switch defaultChecked={strSelected.exchanges[6].differentAmtInAvgPrice} />
																		</Form.Item>
																		<Form.Item name='differentPercentageInAvgPrice' label='Valor de Entrada Diferente (multiplicador de 1 a 3)'>
																			<InputNumber />
																		</Form.Item>
																		<Form.Item name='runInFuturesMarket' label='Mercado Futuros'>
																			<Switch defaultChecked={strSelected.exchanges[6].runInFuturesMarket} />
																		</Form.Item>
																		<Form.Item name='fee' label='Taxa na Exchange'>
																			<InputNumber />
																		</Form.Item>
																		<Form.Item name='buyType' label='Ordem Buy'>
																			<Select>
																				<Select.Option value='limit'>Limit</Select.Option>
																				<Select.Option value='market'>Market</Select.Option>
																			</Select>
																		</Form.Item>
																		<Form.Item name='sellType' label='Ordem Sell'>
																			<Select>
																				<Select.Option value='limit'>Limit</Select.Option>
																				<Select.Option value='market'>Market</Select.Option>
																			</Select>
																		</Form.Item>
																		<Form.Item>
																			<Container>
																				<Button className='btn btn-primary btn-block waves-effect mt-2 waves-light' id='buttonRegister'
																				htmlType='submit'>
																					Update exchange {strSelected.exchanges[6].name}
																				</Button>
																			</Container>
																		</Form.Item>
																	</Form>
																</div>
															: <div></div>
														}
														</div>
													: <div></div>
												}
												</div>
											: <div></div>
										}
										</div>
									: <div></div>
								}
								</div>
							: <div></div>
						}
						</div>
					: <div></div>
				}
				</div>
			: <div></div>
		}
		</>
	)
}

export default StrategyDetails
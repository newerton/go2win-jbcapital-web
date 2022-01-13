import React, { useEffect, useState } from 'react'
import { Button, Table } from 'antd'
import { useSelector } from 'react-redux'
import { IState } from '../../../models/state'
import Column from 'antd/lib/table/Column'
import { FormattedMessage } from 'react-intl'
import FooterDashboard from '../../../components/FooterDashboard'
import { round, timeSpan } from 'jbcapital-common'
import { ChartLineProfit } from '../../../components/Charts'
import { RowCharts, ColChart } from '../../../styles/layouts/balance'
import { Container } from '../../../styles/modules/form'

const Profit: React.FC = () => {

	const { locale, botData } = useSelector((state: IState) => state)
	const [profitTable, setProfitTable] = useState(botData?.profitBot.idx100)
	const [total, setTotal] = useState(() => {
		if (botData?.profitBot.idx100) {
			return botData?.profitBot.idx100[botData?.profitBot.idx100?.length - 1].amount
		}
		return 0
	})

	useEffect(() => {
		if (!profitTable) {
			setProfitTable(botData?.profitBot.idx100)
		}
		if (botData?.profitBot.idx100) {
			setTotal(botData?.profitBot.idx100[botData?.profitBot.idx100?.length - 1].amount)
		}
	}, [botData, profitTable])

	const chartData = botData?.profitBot.idx100?.filter(item =>
		item.date !== 'TOTAL' && (new Date(item.date)) >= new Date(Date.now() - timeSpan('20d')))
	if (chartData) {
		chartData.sort((a, b) => {
			if (new Date(a.date!) < new Date(b.date!)) {
				return 1
			}
			if (new Date(a.date!) === new Date(b.date!)) {
				return 0
			}
			return -1
		})
	}
	const dataProfitLatWAvgPrice: any[] = []
	const dataPL: any[] = []
	if (chartData) {
		for (const pr of chartData) {
			if (pr.date !== 'TOTAL') {
				dataPL.unshift({
					x: locale === 'en-US' ? ((new Date(pr.date)).getMonth() + 1) + '/' + (new Date(pr.date)).getDate() : (new Date(pr.date)).getDate() + '/' + ((new Date(pr.date)).getMonth() + 1),
					y: round(pr.amount,2),
				})
			}
		}
	}
	dataProfitLatWAvgPrice.push({
		id: 'Daily Profit',
		data: dataPL
	})

	const filterDate = async (filter: string) => {
		if (filter && botData?.profitBot.idx100) {
			const newFiltered = botData?.profitBot.idx100.filter(item => (new Date(item.date)) >= new Date(Date.now() - timeSpan(filter + 'd')))
			let t = 0
			for (const n of newFiltered) {
				t += n.amount
			}
			setTotal(t)
			setProfitTable(newFiltered)
			return
		}
		setProfitTable(botData?.profitBot.idx100)
		return
	}
	
	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Profit' /></h4>
								<div className='page-title-right'>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-12'>
											<RowCharts>
												<ColChart>
													<ChartLineProfit data={dataProfitLatWAvgPrice} />
												</ColChart>
											</RowCharts>
										</div>
									</div>
								</div>
							</div>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-xl-2 m-1'>
											<Container>
												<Button className='btn btn-secondary btn-block waves-effect waves-light' id='buttonLogin' htmlType='submit' onClick={() => filterDate('30')}>
													<FormattedMessage id='Last30Days' />
												</Button>
											</Container>
										</div>
										<div className='col-xl-2 m-1'>
											<Container>
												<Button className='btn btn-secondary btn-block waves-effect waves-light' id='buttonLogin' htmlType='submit' onClick={() => filterDate('60')}>
													<FormattedMessage id='Last60Days' />
												</Button>
											</Container>
										</div>
										<div className='col-xl-2 m-1'>
											<Container>
												<Button className='btn btn-secondary btn-block waves-effect waves-light' id='buttonLogin' htmlType='submit' onClick={() => filterDate('90')}>
													<FormattedMessage id='Last90Days' />
												</Button>
											</Container>
										</div>
										<div className='col-xl-2 m-1'>
											<Container>
												<Button className='btn btn-secondary btn-block waves-effect waves-light' id='buttonLogin' htmlType='submit' onClick={() => filterDate('')}>
													<FormattedMessage id='All' />
												</Button>
											</Container>
										</div>
									</div>
								</div>
							</div>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-12'>
											<div className='card'>
												<div className='card-body'>
													<div className='timeline-count mt-2'>
														<div className='row'>
															<div className='table-responsive mt-0'>
																<Table dataSource={profitTable}
																	summary={() => {
																		return (
																			<>
																				<Table.Summary.Row>
																					<Table.Summary.Cell index={0} className='font-weight-bold'><FormattedMessage id='Total' /></Table.Summary.Cell>
																					{botData?.profitBot.idx100 ?
																						<Table.Summary.Cell index={1} className='font-weight-bold'>
																							{total.toFixed(2)}
																						</Table.Summary.Cell>
																						: <div></div>}
																				</Table.Summary.Row>
																			</>
																		)
																	}}
																>
																	<Column title={<FormattedMessage id='Date' />} dataIndex='date' key='name' render={(text, record: any) => record.date === 'TOTAL' ? '' : (new Date(record.date).toLocaleDateString(locale))} />
																	<Column title={<FormattedMessage id='Amount' />} dataIndex='amount' key='amount' render={(text, record: any) => record.date === 'TOTAL' ? '' : (record.amount.toFixed(2))} />
																</Table>
															</div>
														</div>
													</div>
												</div>
											</div>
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

export default Profit
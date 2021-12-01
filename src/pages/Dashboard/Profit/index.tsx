import React from 'react'
import { Table } from 'antd'
import { useSelector } from 'react-redux'
import { IState } from '../../../models/state'
import Column from 'antd/lib/table/Column'
import { FormattedMessage } from 'react-intl'
import { Redirect } from 'react-router'
import RightBar from '../../../components/DRightbar'
import FooterDashboard from '../../../components/FooterDashboard'
import { round, timeSpan } from 'mondvision-common'
import { ChartLineProfit } from '../../../components/Charts'
import { RowCharts, ColChart } from '../../../styles/layouts/balance'

const Profit: React.FC = () => {

	const { locale, botData, botSelected, user } = useSelector((state: IState) => state)

	if (!botSelected) {
		return <Redirect to='/dashboard/bots' />
	}

	const chartData = botData?.profitBot.latWAvgPrice?.filter(item =>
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
						<div className='col-xl-9'>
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
										<div className='col-12'>
											<div className='card'>
												<div className='card-body'>
													<div className='timeline-count mt-2'>
														<div className='row'>
															<div className='table-responsive mt-0'>
																<Table dataSource={botData?.profitBot.latWAvgPrice}
																	summary={() => {
																		return (
																			<>
																				<Table.Summary.Row>
																					<Table.Summary.Cell index={0} className='font-weight-bold'><FormattedMessage id='Total' /></Table.Summary.Cell>
																					{botData?.profitBot.latWAvgPrice ?
																						<Table.Summary.Cell index={1} className='font-weight-bold'>
																							{botData?.profitBot.latWAvgPrice[botData?.profitBot.latWAvgPrice.length - 1].amount.toFixed(2)}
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

export default Profit
import React from 'react'
import { useSelector } from 'react-redux'
import { Redirect } from 'react-router'
import { IOrderWeb, OrderWeb } from 'mondvision-common'
import { FormattedMessage } from 'react-intl'
import { IState } from '../../../models/state'
import RightBar from '../../../components/DRightbar'
import FooterDashboard from '../../../components/FooterDashboard'

const Executions: React.FC = () => {
	const { locale, botData, botSelected } = useSelector((state: IState) => state)

	if (!botSelected ) {
		return <Redirect to='/dashboard/bots' />
	}

	const ordersWebArray: IOrderWeb[] = []
	let order: IOrderWeb = new OrderWeb()
	const matchsIncluded: string[] = []

	if (botData) {
		const ordersFiltered = botData.orders.filter(item => item.strategy !== 'manual')
		for (const o of ordersFiltered) {
			if (!matchsIncluded.includes(o.matchId!)) {
				if (o.side === 'sell') {
					order.sell.push(o)
				} else {
					order.buy.push(o)
				}
				for (const or of ordersFiltered) {
					if (o.matchId === or.matchId && o.orderId !== or.orderId) {
						if (or.side === 'sell') {
							order.sell.push(or)
						} else {
							order.buy.push(or)
						}
					}
				}
				matchsIncluded.push(o.matchId!)
				order.matchId = o.matchId
				order.createdAt = o.createdAt
				order.strategy = o.strategy
				if (o.profit) {
					order.profit = o.profit
				}
				ordersWebArray.push(order)
				order = new OrderWeb()
			}
		}
	}

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'>{<FormattedMessage id='StrategyExecutions' />}</h4>
								<div className='page-title-right'>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-xl-9'>
							{ordersWebArray ? (
								ordersWebArray.map((o) => {
									return (
										<div className='card'>
											<div className='card-body'>
												<div className='row'>
													<div className='col-12'>
														<p className='text-muted font-weight-bold mt-1 mb-0'>
															<FormattedMessage id='Date' />: {new Date(o.createdAt!).toLocaleString(locale)} - <FormattedMessage id='BotId' />: {o.matchId} - <FormattedMessage id='Strategy' />: {o.strategy} - <FormattedMessage id='Profit' />: {o.profit}
														</p>
														{o.sell ? (
															o.sell.map((s) => {
																return (
																	<p className='mt-1 mb-0'>
																		<FormattedMessage id='AskSide' /> {s.exchangeName}: {s.symbol} - {s.amount} - {s.price} -{' '}
																		{s.exchangeStatus} -{' '} {new Date(s.createdAt!).toLocaleString(locale)}
																	</p>
																)
															})
															) : (
																<div></div>
														)}
														{o.buy ? (
															o.buy.map((b) => {
																return (
																	<p className='mt-1 mb-0'>
																		<FormattedMessage id='BidSide' /> {b.exchangeName}: {b.symbol} - {b.amount} - {b.price} -{' '}
																		{b.exchangeStatus} -{' '} {new Date(b.createdAt!).toLocaleString(locale)}
																	</p>
																)
															})
															) : (
																<div></div>
														)}
													</div>
												</div>
											</div>
										</div>
									)
								})
								) : (
									<div></div>
							)}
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

export default Executions

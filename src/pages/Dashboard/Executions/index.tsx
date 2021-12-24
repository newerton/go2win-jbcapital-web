import React from 'react'
import { useSelector } from 'react-redux'
import { IOrderWeb, OrderWeb } from 'jbcapital-common'
import { FormattedMessage } from 'react-intl'
import { IState } from '../../../models/state'
import FooterDashboard from '../../../components/FooterDashboard'

const Executions: React.FC = () => {
	const { locale, botData } = useSelector((state: IState) => state)

	const ordersWebArray: IOrderWeb[] = []
	let order: IOrderWeb = new OrderWeb()

	if (botData) {
		for (const o of botData.orders) {
			if (o.actionType === 'sell') {
				order.profit = o.profitUsd
				order.transactionTime = o.transactionTime
				order.sell.push(o)
				for (const o2 of botData.orders) {
					if (o2.actionType === 'buy' && o2.transactionId === o.referenceId) {
						order.buy.push(o2)
					}
				}
				ordersWebArray.push(order)
				order = new OrderWeb()
			}
			if (o.actionType === 'deposit') {
				order.profit = o.profitUsd
				order.transactionTime = o.transactionTime
				order.sell.push(o)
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
						<div className='col-xl-12'>
							{ordersWebArray ? (
								ordersWebArray.map((o) => {
									return (
										<div className='card'>
											<div className='card-body'>
												<div className='row'>
													<div className='col-12'>
														<p className='text-muted font-weight-bold mt-1 mb-0'>
															<FormattedMessage id='Date' />: {new Date(o.transactionTime!).toLocaleString(locale)} - <FormattedMessage id='Profit' />: {o.profit} USD
														</p>
														{o.sell ? (
															o.sell.map((s) => {
																return (
																	<p className='mt-1 mb-0'>
																		<FormattedMessage id='AskSide' />: {s.longCode}{' '} - {s.transactionId}: {s.amount} BTC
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
																		<FormattedMessage id='BidSide' />: {b.longCode}{' '} - {b.transactionId}: {b.amount} BTC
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

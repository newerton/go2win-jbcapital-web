import React from 'react'
import { useSelector } from 'react-redux'
import { IState } from '../../../models/state'
import RightBar from '../../../components/DRightbar'
import { FormattedMessage } from 'react-intl'
import FooterDashboard from '../../../components/FooterDashboard'
import { Redirect } from 'react-router'

const Balance: React.FC = () => {

	const { botData, botSelected } = useSelector((state: IState) => state)

	if (!botSelected) {
		return <Redirect to='/dashboard/bots' />
	}

	const balances = botData?.balances.filter(item => item.exchangeName !== 'TOTAL')
	const balancesTotal = botData?.balances.filter(item => item.exchangeName === 'TOTAL')

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Balances' /></h4>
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
											<div className='card'>
												<div className='card-body'>
													<div className='timeline-count mt-2'>
														<div className='row'>
															<div className='table-responsive mt-0'>
																<table className='table table-centered mb-0'>
																	<thead>
																		<tr className='text-dark'>
																			<th scope='col'><FormattedMessage id='Cryptocurrency' /></th>
																			{balances ?
																				balances.map((b) => {
																					return (
																						<th scope='col'>{b.exchangeName}</th>
																					)
																				})
																				: <th></th>
																			}
																			<th scope='col'><FormattedMessage id='Total' /></th>
																		</tr>
																	</thead>
																	<tbody>
																		<tr>
																			<td scope='col'>USD</td>
																			{balances ?
																				balances.map((b) => {
																					return (
																						<td scope='col'>{(b.usd + b.usdt).toFixed(2)}</td>
																					)
																				})
																				: <td></td>
																			}
																			{balancesTotal ?
																				balancesTotal.map((b) => {
																					return (
																						<td scope='col' className='font-weight-bold'>{(b.usd + b.usdt).toFixed(2)}</td>
																					)
																				})
																				: <td></td>
																			}
																		</tr>
																		<tr>
																			<td scope='col'><FormattedMessage id='USDFutures' /></td>
																			{balances ?
																				balances.map((b) => {
																					return (
																						<td scope='col'>{(b.usdtFutures).toFixed(2)}</td>
																					)
																				})
																				: <td></td>
																			}
																			{balancesTotal ?
																				balancesTotal.map((b) => {
																					return (
																						<td scope='col' className='font-weight-bold'>{(b.usdtFutures).toFixed(2)}</td>
																					)
																				})
																				: <td></td>
																			}
																		</tr>
																		<tr>
																			<td scope='col'>BTC</td>
																			{balances ?
																				balances.map((b) => {
																					return (
																						<td scope='col'>{b.btc.toFixed(8)}</td>
																					)
																				})
																				: <td></td>
																			}
																			{balancesTotal ?
																				balancesTotal.map((b) => {
																					return (
																						<td scope='col' className='font-weight-bold'>{b.btc.toFixed(8)}</td>
																					)
																				})
																				: <td></td>
																			}
																		</tr>
																		<tr>
																			<td scope='col'><FormattedMessage id='BTCFutures' /></td>
																			{balances ?
																				balances.map((b) => {
																					return (
																						<td scope='col'>{b.btcFutures.toFixed(8)}</td>
																					)
																				})
																				: <td></td>
																			}
																			{balancesTotal ?
																				balancesTotal.map((b) => {
																					return (
																						<td scope='col' className='font-weight-bold'>{b.btcFutures.toFixed(8)}</td>
																					)
																				})
																				: <td></td>
																			}
																		</tr>
																		<tr>
																			<td scope='col'>ETH</td>
																			{balances ?
																				balances.map((b) => {
																					return (
																						<td scope='col'>{b.eth.toFixed(8)}</td>
																					)
																				})
																				: <td></td>
																			}
																			{balancesTotal ?
																				balancesTotal.map((b) => {
																					return (
																						<td scope='col' className='font-weight-bold'>{b.eth.toFixed(8)}</td>
																					)
																				})
																				: <td></td>
																			}
																		</tr>
																		<tr>
																			<td scope='col'>BNB</td>
																			{balances ?
																				balances.map((b) => {
																					return (
																						<td scope='col'>{b.bnb.toFixed(8)}</td>
																					)
																				})
																				: <td></td>
																			}
																			{balancesTotal ?
																				balancesTotal.map((b) => {
																					return (
																						<td scope='col' className='font-weight-bold'>{b.bnb.toFixed(8)}</td>
																					)
																				})
																				: <td></td>
																			}
																		</tr>
																		<tr>
																			<td scope='col'>CHZ</td>
																			{balances ?
																				balances.map((b) => {
																					return (
																						<td scope='col'>{b.chz.toFixed(8)}</td>
																					)
																				})
																				: <tr></tr>
																			}
																			{balancesTotal ?
																				balancesTotal.map((b) => {
																					return (
																						<td scope='col' className='font-weight-bold'>{b.chz.toFixed(8)}</td>
																					)
																				})
																				: <td></td>
																			}
																		</tr>
																		<tr>
																			<td scope='col'>LINK</td>
																			{balances ?
																				balances.map((b) => {
																					return (
																						<td scope='col'>{b.link.toFixed(8)}</td>
																					)
																				})
																				: <td></td>
																			}
																			{balancesTotal ?
																				balancesTotal.map((b) => {
																					return (
																						<td scope='col' className='font-weight-bold'>{b.link.toFixed(8)}</td>
																					)
																				})
																				: <td></td>
																			}
																		</tr>
																		<tr>
																			<td scope='col'>ADA</td>
																			{balances ?
																				balances.map((b) => {
																					return (
																						<td scope='col'>{b.ada.toFixed(8)}</td>
																					)
																				})
																				: <td></td>
																			}
																			{balancesTotal ?
																				balancesTotal.map((b) => {
																					return (
																						<td scope='col' className='font-weight-bold'>{b.ada.toFixed(8)}</td>
																					)
																				})
																				: <tr></tr>
																			}
																		</tr>
																	</tbody>
																</table>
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
					{/* <!-- start row --> */}
				</div>
				{/* <!-- end main content--> */}
				<div className='d-none d-lg-block'>
					<FooterDashboard />
				</div>
			</div>
		</>
	)
}

export default Balance

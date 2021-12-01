import React from 'react'
import { FormattedMessage } from 'react-intl'
import { useSelector } from 'react-redux'
import FooterDashboard from '../../../../components/FooterDashboard'
import { IState } from '../../../../models/state'

const DashboardBrokerHome: React.FC = () => {

	const { user, botData, broker } = useSelector((state: IState) => state)

	let allProfit = 0
	if (botData && botData.profitBot && botData.profitBot.latWAvgPrice && botData.profitBot.latWAvgPrice[botData?.profitBot?.latWAvgPrice.length - 1]) {
		allProfit = botData.profitBot.latWAvgPrice[botData?.profitBot.latWAvgPrice.length - 1].amount
	}

	let profitCustomers = 0
	if (broker && broker.statement) {
		for (const st of broker.statement) {
			profitCustomers += st.amount
		}
	}

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='DashboardBroker' /></h4>
								<div className='page-title-right'>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-xl-3'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-2'>
											<i className='mdi mdi-cash-usd-outline mb-50' style={{ fontSize: '40px' }}></i>
										</div>
										<div className='col-8 ml-1'>
											<div>
												<p className='text-muted font-weight-medium mt-1 mb-0'><FormattedMessage id='Performance' /></p>
												{(allProfit && allProfit !== 0) ?
													<h3>+$ {allProfit.toFixed(2)}</h3>
													: <h3>+$ </h3>
												}
											</div>
											<p className='mb-0'>
												<span className='badge badge-soft mr-2'><FormattedMessage id='TotalObtainedPeriod' /></span>
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className='col-xl-3'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-2'>
											<i className='mdi mdi-cash-usd-outline mb-50' style={{ fontSize: '40px' }}></i>
										</div>
										<div className='col-8 ml-1'>
											<div>
												<p className='text-muted font-weight-medium mt-1 mb-0'><FormattedMessage id='ProfitClients' /></p>
												{(profitCustomers && profitCustomers !== 0) ?
													<h3>+$ {profitCustomers.toFixed(2)}</h3>
													: <h3>+$ </h3>
												}
											</div>
											<p className='mb-0'>
												<span className='badge badge-soft mr-2'><FormattedMessage id='TotalObtainedPeriod' /></span>
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className='col-xl-3'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-2'>
											<i className='mdi mdi-cash-usd-outline mb-50' style={{ fontSize: '40px' }}></i>
										</div>
										<div className='col-8 ml-1'>
											<div>
												<p className='text-muted font-weight-medium mt-1 mb-0'><FormattedMessage id='TotalProfit' /></p>
												{((allProfit || profitCustomers) && (profitCustomers + allProfit) !== 0) ?
													<h3>+$ {(allProfit + profitCustomers).toFixed(2)}</h3>
													: <h3>+$ </h3>
												}
											</div>
											<p className='mb-0'>
												<span className='badge badge-soft mr-2'><FormattedMessage id='TotalObtainedPeriod' /></span>
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className='col-xl-3'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-2'>
											<i className='mdi mdi-coin-outline mb-50' style={{ fontSize: '40px' }}></i>
										</div>
										<div className='col-8 ml-1'>
											<div>
												<p className='text-muted font-weight-medium mt-1 mb-0'><FormattedMessage id='BotCredits' /></p>
												<h3>{user?.wallet?.balance.toFixed(2)}</h3>
											</div>
											<p className='mb-0 '>
												<span className='badge badge-soft-secondary mr-2'><FormattedMessage id='RemainingBalance' /></span>
											</p>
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

export default DashboardBrokerHome

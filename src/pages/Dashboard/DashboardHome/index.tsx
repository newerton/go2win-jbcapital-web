import { round, timeSpan } from 'mondvision-common'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import RightBar from '../../../components/DRightbar'
import FooterDashboard from '../../../components/FooterDashboard'
import { IState } from '../../../models/state'
import { FormattedMessage } from 'react-intl'
import Usdt from './../../../assets/img/usdt.jpg'
import { ChartLineProfit } from '../../../components/Charts'
import { RowCharts, ColChart } from '../../../styles/layouts/balance'

const DashboardHome: React.FC = () => {

	const { user, botData, locale } = useSelector((state: IState) => state)

	const dispatch = useDispatch()
	dispatch({ type: 'cryptoSelected.Change', cryptoSelected: null })
	dispatch({ type: 'strSelected.Change', strSelected: null })

	// if (user!.bots.length > 1) {
	// 	return <Redirect to='/dashboard/bots' />
	// }

	let amount = 0
	const qrCodeUrlBase = 'https://chart.googleapis.com/chart?chs=200x200&chld=M%7C0&cht=qr&chl='
	let qrCodeUrl = ''
	if (user && user.wallet && user.wallet.statement && user.wallet.statement.length > 0 && user.addressTRX) {
		for (const st of user.wallet.statement) {
			if (!st.hash) {
				amount = st.amount
				qrCodeUrl = qrCodeUrlBase + encodeURIComponent(user.addressTRX)
			}
		}
	}

	let allProfit = 0
	if (botData && botData.profitBot && botData.profitBot.latWAvgPrice && botData.profitBot.latWAvgPrice[botData?.profitBot?.latWAvgPrice.length - 1]) {
		allProfit = botData.profitBot.latWAvgPrice[botData?.profitBot.latWAvgPrice.length - 1].amount
	}
	let profitToday = 0
	const chartData = botData?.profitBot.latWAvgPrice?.filter(item =>
		item.date !== 'TOTAL' && (new Date(item.date)) >= new Date(Date.now() - timeSpan('7d')))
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
			if ((new Date(pr.date)).getDate() === (new Date(Date.now())).getDate()) {
				profitToday = pr.amount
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
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Dashboard' /></h4>
								<div className='page-title-right'>
									{/* <ol className='breadcrumb m-0'>
										<li className='breadcrumb-item active'>Depositar Crédito</li>
									</ol> */}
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
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-2'>
											<i className=' mdi mdi-chart-timeline-variant mb-50' style={{ fontSize: '40px' }}></i>
										</div>
										<div className='col-8 ml-2'>
											<div>
												<p className='text-muted font-weight-medium mt-1 mb-0'><FormattedMessage id='ProfitToday' /></p>
												{(profitToday && profitToday !== 0) ?
													<h3>+$ {profitToday.toFixed(2)}</h3>
													: <h3>+$ </h3>
												}
												<p className='mb-0 font-size-8 text-justify'>
													<FormattedMessage id='AllYourProfitCustody' />
												</p>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className='col-xl-6'>
							{(round(user?.wallet?.balance!, 2) < 10 && user?.addressTRX && amount !== 0 && qrCodeUrl !== '') ?
								<div className='card'>
									<div className='card-body'>
										<h4 className='card-title mb-4 font-size-20'><FormattedMessage id='RechargeBot' /></h4>
										<p className='mr-2 font-size-16 text-justify'><FormattedMessage id='AvoidBlockBot' /></p>
										<p className='mr-2 font-size-16 mt-3'><FormattedMessage id='SendUSDTWallet' /></p>
										<p className='mr-2 font-size-14 mt-1'><FormattedMessage id='SuggestedValue' />{amount.toFixed(2)}<FormattedMessage id='BasedProfits30Days' /></p>
										<p className='mr-2 mt-1 text-center'><img src={Usdt} alt='Usdt' height='50'/></p>
										<p className='mr-2 mt-1 text-center'><img src={qrCodeUrl} alt='QR Code' height='100' /></p>
										<p className='mr-2 font-size-14 mt-2 text-center font-weight-bold'>{user.addressTRX}</p>
									</div>
								</div>
								: <div></div>
							}
							<div className='card'>
								<div className='card-body'>
									<h4 className='card-title mb-4'><FormattedMessage id='DailyPerformance' /></h4>
									<RowCharts>
										<ColChart>
											<ChartLineProfit data={dataProfitLatWAvgPrice} />
										</ColChart>
									</RowCharts>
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

export default DashboardHome

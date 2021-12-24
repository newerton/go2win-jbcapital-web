import React from 'react'
import FooterDashboard from '../../../../components/FooterDashboard'
import { FormattedMessage } from 'react-intl'
import { useSelector } from 'react-redux'
import { IState } from '../../../../models/state'

const DashboardAdminHome: React.FC = () => {

	const { admin } = useSelector((state: IState) => state)

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='DashboardAdmin' /></h4>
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
												<p className='text-muted font-weight-medium mt-1 mb-0'><FormattedMessage id='AllExchangeAmount' /></p>
												{(admin && admin.basicData && admin.basicData.allExchangeBalance && admin.basicData.allExchangeBalance !== 0) ?
													<h3>+ {admin.basicData.allExchangeBalance.toFixed(2)} BTC</h3>
													: <h3>+ BTC</h3>
												}
											</div>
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
											<i className='mdi mdi-account mb-50' style={{ fontSize: '40px' }}></i>
										</div>
										<div className='col-8 ml-1'>
											<div>
												<p className='text-muted font-weight-medium mt-1 mb-0'><FormattedMessage id='QtdActiveUsers' /></p>
												{(admin && admin.basicData && admin.basicData.qtdActiveUsers && admin.basicData.qtdActiveUsers !== 0) ?
													<h3>{admin.basicData.qtdActiveUsers.toFixed(0)}</h3>
													: <h3></h3>
												}
											</div>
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
												<p className='text-muted font-weight-medium mt-1 mb-0'><FormattedMessage id='TotalProfit' /></p>
												{(admin && admin.basicData && admin.basicData.allProfit && admin.basicData.allProfit !== 0) ?
													<h3>$ {admin.basicData.allProfit.toFixed(2)}</h3>
													: <h3>$ </h3>
												}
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

export default DashboardAdminHome

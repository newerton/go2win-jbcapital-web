import React from 'react'
import { useSelector } from 'react-redux'
import { IState } from '../../../models/state'
import Usdt from './../../../assets/img/usdt.jpg'
import { FormattedMessage } from 'react-intl'
import FooterDashboard from '../../../components/FooterDashboard'
import RightBar from '../../../components/DRightbar'
import { Redirect } from 'react-router'

const Deposit: React.FC = () => {
	const { user } = useSelector((state: IState) => state)

	if (!user) {
		return <Redirect to='/login' />
	}

	const qrCodeUrlBase = 'https://chart.googleapis.com/chart?chs=200x200&chld=M%7C0&cht=qr&chl='
	const qrCodeUrl = qrCodeUrlBase + encodeURIComponent(user.addressTRX!)

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Wallet' /></h4>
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
											{user.addressTRX ?
												<div>
													<img src={qrCodeUrl} alt='QR Code' className='mt-4' height='200' />
													<p className='text-muted font-weight-medium font-size-14 mt-4 mb-1'>{user.addressTRX!}</p>
													<img src={Usdt} alt='Usdt' className='mt-4' height='80' />
													<p className='mt-4 font-size-12'>
														<FormattedMessage id='SendAnyValueWallet' />
													</p>
												</div>
											: <div>
													<p className='mb-4 font-size-8 text-justify'><FormattedMessage id='TryAgainLater2' /></p>
												</div>
											}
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

export default Deposit

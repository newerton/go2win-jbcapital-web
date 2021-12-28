import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Redirect } from 'react-router-dom'
import { IState } from '../../models/state'
import { FormattedMessage } from 'react-intl'
import logoImg from './../../assets/img/logo-sm-dark.png'
import { Button, Form, Input } from 'antd'
import LanguageChange from '../../components/LanguageChange'
import Usdt from './../../assets/img/usdt.jpg'

const Pending: React.FC = () => {

	const user = useSelector((state: IState) => state.user)

	if (!user) {
		return <Redirect to='/login' />
	}

	let feeAmount = 0
	let initAmount = 0
	let totalAmount = 0
	let checkNewUser = true
	const qrCodeUrlBase = 'https://chart.googleapis.com/chart?chs=200x200&chld=M%7C0&cht=qr&chl='
	let qrCodeUrl = ''
	if (user && user.wallet && user.wallet.statement && user.wallet.statement.length > 0 && user.addressTRX) {
		let checkAnnuity = false
		for (const st of user.wallet.statement) {
			if (!st.hash) {
				initAmount = st.amount
				qrCodeUrl = qrCodeUrlBase + encodeURIComponent(user.addressTRX)
			}
			if (st.type === 'Subscription Fee') {
				feeAmount = st.amount * (-1)
			}
			if ((st.type === 'Subscription Fee + Initial Deposit' || st.type === 'Initial Deposit') && st.hash) {
				checkAnnuity = true
			}
			if (st.type.includes('Profit Orders')) {
				checkNewUser = false
			}
		}
		if (checkAnnuity) {
			feeAmount = 0
		}
		if (initAmount === 0 && user.wallet.balance * (-1) > 0) {
			initAmount = (user.wallet.balance * (-1)) + feeAmount
		}
		initAmount = initAmount - feeAmount
		totalAmount = initAmount + feeAmount
	}

	return (
		<>
			<div className='account-pages my-5 pt-sm-5'>
				<div className='container'>
					<div className='row justify-content-center'>
						<div className='col-md-8 col-lg-6 col-xl-5'>
							<LanguageChange />
							<div className='card overflow-hidden'>
								<div className='bg-login text-center'>
									<div className='bg-login-overlay'></div>
									<div className='position-relative'>
										<h5 className='text-white font-size-20'><FormattedMessage id='WelcomeBack' /></h5>
										<a href='/login' className='logo logo-admin mt-4'>
											<img src={logoImg} alt='' height='60' />
										</a>
									</div>
								</div>
								<div className='card-body pt-5'>
									<div className='p-2'>
										{(user.addressTRX !== '' && totalAmount !== 0 && qrCodeUrl !== '') ?
											<div className='mt-2'>
												<h4 className='card-title mb-4 font-size-20'><FormattedMessage id='InitialDepositAndAnnuity' /></h4>
												<p className='mr-2 font-size-16 mt-3'><FormattedMessage id='SendUSDTWalletInitial' /></p>
												<p className='mr-2 font-size-14 mt-1'><FormattedMessage id='FeeValue' />{feeAmount.toFixed(2)} USDT</p>
												<p className='mr-2 font-size-14 mt-1'><FormattedMessage id='SuggestedInitialValue' />{initAmount.toFixed(2)} USDT</p>
												<p className='mr-2 font-size-14 mt-1'><FormattedMessage id='SuggestedTotal' />{totalAmount.toFixed(2)} USDT</p>
												<p className='mr-2 mt-1 text-center'><img src={Usdt} alt='Usdt' height='50' /></p>
												<p className='mr-2 mt-1 text-center'><img src={qrCodeUrl} alt='QR Code' height='100' /></p>
												<p className='mr-2 font-size-14 mt-2 text-center font-weight-bold'>{user.addressTRX}</p>
												{user.wallet && !checkNewUser ?
													<div>
														<p className='mr-2 font-size-12 mt-1'><FormattedMessage id='ActualBalancePlatform' />{user.wallet.balance.toFixed(2)} USDT</p>
														<p className='mr-2 font-size-12 mt-1'><FormattedMessage id='BlockedNoCopyTrade' /></p>
													</div>
													: <div></div>
												}
												<p><FormattedMessage id='Payment24Hours' /></p>
											</div>
											: <div className='mt-2'>
												<p><FormattedMessage id='TryAgainLater' /></p>
											</div>
										}
									</div>
								</div>
							</div>
							<div className='mt-5 text-center'>
								<p>© 2021 JBCapitalsp</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default Pending

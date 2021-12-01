import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { IState } from '../../models/state'
import { FormattedMessage } from 'react-intl'
import imgAvatarBot from '../../assets/img/bot.png'

const RightBar: React.FC = () => {

	const { botSelected, user, cryptocurrencies } = useSelector((state: IState) => state)
	const [botStatus, setBotStatus] = useState(false)

	const updates = () => {
		if (user) {
			for (const bot of user.bots) {
				if (bot.botId === botSelected) {
					setBotStatus(bot.active)
				}
			}
		}
	}

	useEffect(() => {
		updates()
	}, [botSelected, user])

	return (
		<>
			<div className='col-xl-3'>
				<div className='card '>
					<div className='card-body'>
						<div className='profile-widgets py-3'>
							<div className='text-center'>
								<div className=''>
									<img src={imgAvatarBot} alt='' className='avatar-lg mx-auto img-thumbnail rounded-circle' />
								</div>
								<div className='mt-3 '>
									<a href='#' className='text-dark font-weight-medium font-size-17'>{botSelected}</a>
									<p className='text-body'><FormattedMessage id='UsingMoment' /></p>
								</div>
								<div className='row mt-4 border border-left-0 border-right-0 p-3'>
									<div className='col-md-6 p-2'>
										<h6 className='text-muted'><FormattedMessage id='Status' /></h6>
										{botStatus ?
											<span className='badge badge-success' style={{ fontSize: '14px' }}><FormattedMessage id='Running' /></span>
											: <span className='badge badge-danger' style={{ fontSize: '14px' }}><FormattedMessage id='Stopped' /></span>
										}
									</div>
									<div className='col-md-6 p-2'>
										<h6 className='text-muted'><FormattedMessage id='Strategies' /></h6>
										{cryptocurrencies ?
											cryptocurrencies.map((c) => {
												return (
													<div>
														{c.strategies.arbitrage.active || c.strategies.marketMaker.active || c.strategies.latWAvgPrice.active || c.strategies.supResChannels.active ?
															<p className='mb-0 font-size-8 font-weight-medium text-muted'>{c.name}</p>
															: <div></div>
														}
														{c.strategies.arbitrage.active ?
															<p className='mb-0 font-size-6 text-muted'>{c.strategies.arbitrage.name}</p>
															: <div></div>
														}
														{c.strategies.marketMaker.active ?
															<p className='mb-0 font-size-6 text-muted'>{c.strategies.marketMaker.name}</p>
															: <div></div>
														}
														{c.strategies.latWAvgPrice.active ?
															<p className='mb-0 font-size-6 text-muted'>{c.strategies.latWAvgPrice.name}</p>
															: <div></div>
														}
														{c.strategies.supResChannels.active ?
															<p className='mb-0 font-size-6 text-muted'>{c.strategies.supResChannels.name}</p>
															: <div></div>
														}
													</div>
												)
											})
											: <div></div>
										}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className='card '>
					<div className='card-body'>
						<div className='profile-widgets py-3'>
							<div className='text-center'>
								<div className='mt-3 '>
									<p className='text-body'><FormattedMessage id='IPExchanges' /></p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default RightBar

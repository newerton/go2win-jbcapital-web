import { ActionCreators, round } from 'mondvision-common'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IState } from '../../../models/state'
import { FormattedMessage } from 'react-intl'
import { Switch, Tag } from 'antd'
import { ws } from '../../../functions/ws'
import RightBar from '../../../components/DRightbar'
import FooterDashboard from '../../../components/FooterDashboard'
import { v4 as uuid } from 'uuid'

const RealTimeWatch: React.FC = () => {
	const { botData, locale, realTimeWatch } = useSelector((state: IState) => state)

	const dispatch = useDispatch()

	const realTimeWOn = (): void => {

		const newValeuRTW = !realTimeWatch

		dispatch({ type: 'realTimeWatch.change', realTimeWatch: newValeuRTW })
		ws.send(ActionCreators.User.setRealTimeWatch(newValeuRTW))
	}

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='RealTimeWatching' /></h4>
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
										<div className='col-12 ml-1 text-center'>
											<p className='text-muted font-weight-medium mt-1 mb-0'><FormattedMessage id='EnableRealTimeWatching' /></p>
												<br />
												<br />
												<Switch
													defaultChecked={realTimeWatch}
													checked={realTimeWatch}
													onChange={(e) => realTimeWOn()}
												/>
												<br />
												<br />
											<p className='mb-0'>
												{realTimeWatch ?
													<Tag color={'green'} key={uuid()}><FormattedMessage id='Monitoring' /></Tag>
													: <Tag color={'blue'} key={uuid()}><FormattedMessage id='Waiting' /></Tag>
												}
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className='col-xl-6'>
							<div className='card'>
								<div className='card-body'>
									{botData?.realTimeWatch ? (
										botData.realTimeWatch.map((r) => {
											return (
												<div>
													<p className='text-muted font-weight-medium mt-1 mb-0'>
														<FormattedMessage id='Date' />: {new Date(r.createdAt!).toLocaleString(locale)} - {round(((r.finalBidPrice! - r.finalAskPrice!) / r.finalBidPrice!),5)} %
													</p>
													<p>
														<FormattedMessage id='BidSide' />: {r.bidExchangeName} {r.finalBidPrice} X {r.finalAskPrice} {r.askExchangeName} :<FormattedMessage id='AskSide' />
													</p>
												</div>
											)
										})
									) : (
										<div></div>
									)}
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

export default RealTimeWatch

import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IState } from '../../../../models/state'
import FooterDashboard from '../../../../components/FooterDashboard'
import { ws } from '../../../../functions/ws'
import { ActionCreators } from 'mondvision-common'
import { Container } from '../../../../styles/modules/form'
import { Button } from 'antd'
import { FormattedMessage } from 'react-intl'

const AlertsAdmin: React.FC = () => {

	const { alerts, locale } = useSelector((state: IState) => state)

	const dispatch = useDispatch()

	const markRead = (alertId: string): void => {
		for (const a of alerts) {
			if (a.alertId === alertId) {
				a.read = true
			}
		}
		dispatch({ type: ActionCreators.Alert.load, alerts: alerts })
		ws.send(ActionCreators.Admin.markAlertRead(alertId))
	}

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='Alerts' /></h4>
								<div className='page-title-right'>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-md-12 col-xl-12'>
							{alerts.length > 0 ?
								alerts.map((a) => {
									return (
										<div className='card'>
											<div className='card-body'>
												<div className='row m-2'>
													<div className='col-12'>
														<p className='text-dark font-weight-medium'>
															{a.title}
														</p>
													</div>
												</div>
												<div className='row m-2'>
													<div className='col-12'>
														<p className='text-muted font-weight-medium'>
															{a.message}
														</p>
													</div>
												</div>
												<div className='row m-2'>
													<div className='col-md-0 col-xl-8'></div>
													<div className='col-md-6 col-xl-2'>
														{!a.read ?
															<Container>
																<Button onClick={() => {
																	markRead(a.alertId)
																	document.getElementById(a.alertId)?.classList.add('d-none')
																	}} className='btn btn-primary btn-block waves-effect mt-2 waves-light' id={a.alertId} htmlType='submit'>
																	<FormattedMessage id='MarkAsRead' />
																</Button>
															</Container>
															: <div></div>
														}
													</div>
													<div className='col-md-6 col-xl-2'>
														<p className='text-muted font-weight-medium mt-1 mb-0'>
															{new Date(a.createdAt!).toLocaleString(locale)}
														</p>
													</div>
												</div>
											</div>
										</div>
									)
								})
								: <div></div>
							}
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

export default AlertsAdmin
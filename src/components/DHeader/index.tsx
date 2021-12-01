import React from 'react'
import LogoImg from '../../assets/img/logo_white.png'
import LogoSmImg from '../../assets/img/logo-sm-white.png'
import fBR from '../../assets/img/flags/brazil.gif'
import fUS from '../../assets/img/flags/us.jpg'
import fES from '../../assets/img/flags/spain.jpg'
import imgAvatar from '../../assets/img/logo-sm-dark.png'
import { useSelector, useDispatch } from 'react-redux'
import { IState } from '../../models/state'
import { useHistory } from 'react-router-dom'
import { FormattedMessage } from 'react-intl'

const DHeader: React.FC = () => {

	const { locale, user, alerts } = useSelector((state: IState) => state)
	const history = useHistory()
	const dispatch = useDispatch()
	
	const changeLanguage = async (localeNew: any) => {
		dispatch({ type: 'locale.change', locale: localeNew })
	}

	const fullScreen = async () => {
		if (!document.fullscreenElement) {
			if (document.documentElement.requestFullscreen) {
				document.documentElement.requestFullscreen()
			}
		}
	}

	const btnMenu = async () => {
		if (document.body.classList.contains('sidebar-enable')) {
			document.body.classList.remove('sidebar-enable')
		} else {
			document.body.classList.add('sidebar-enable')
		}
	}

	const btnMenuRemove = async () => {
		document.body.classList.remove('sidebar-enable')
	}

	return (
		<>
			<header id='page-topbar'>
				<div className='navbar-header'>
					<div className='container-fluid'>
						<div className='float-right'>
							<div className='dropdown d-inline-block'>
								<button type='button' onClick={() => btnMenuRemove()} className='btn header-item waves-effect' data-toggle='dropdown' aria-haspopup='true' aria-expanded='false'>
									{locale === 'pt-BR' ?
										<img className='' src={fBR} alt='Header Language' height='16' />
										: locale === 'en-US' ?
											<img className='' src={fUS} alt='Header Language' height='16' />
											: <img className='' src={fES} alt='Header Language' height='16' />
									}
								</button>
								<div className='dropdown-menu dropdown-menu-right'>
									<button onClick={() => changeLanguage('pt-BR')} className='dropdown-item notify-item'>
										<img src={fBR} alt='user-image' className='mr-1' height='12' /> <span className='align-middle'>Português</span>
									</button>
									<button onClick={() => changeLanguage('en-US')} className='dropdown-item notify-item'>
										<img src={fUS} alt='user-image' className='mr-1' height='12' /> <span className='align-middle'>English</span>
									</button>
									<button onClick={() => changeLanguage('es-ES')}  className='dropdown-item notify-item'>
										<img src={fES} alt='user-image' className='mr-1' height='12' /> <span className='align-middle'>Español</span>
									</button>
								</div>
							</div>
							<div className='dropdown d-none d-lg-inline-block ml-1'>
								<button type='button' onClick={() => fullScreen()} className='btn header-item noti-icon waves-effect' data-toggle='fullscreen'>
									<i className='mdi mdi-fullscreen'></i>
								</button>
							</div>
							<div className='dropdown d-inline-block'>
								<button type='button' onClick={() => btnMenuRemove()} className='btn header-item noti-icon waves-effect' id='page-header-notifications-dropdown' data-toggle='dropdown' aria-haspopup='true' aria-expanded='false'>
									<i className='mdi mdi-bell-outline'></i>
									{alerts.filter(i => !i.read).length > 0 ?
										<span className='badge badge-danger badge-pill' style={{ marginLeft: '-10px' }} >{alerts.filter(i => !i.read).length}</span>
										: <div></div>
									}
								</button>
								<div className='dropdown-menu dropdown-menu-lg dropdown-menu-right p-0' aria-labelledby='page-header-notifications-dropdown'>
									<div className='p-3'>
										<div className='row align-items-center'>
											<div className='col'>
												<h6 className='m-0'><FormattedMessage id='Notifications' /></h6>
											</div>
											<div className='col-auto'>
												<a onClick={() => {
													btnMenuRemove()
													history.push('/dashboard/alerts')
												}} className='small'><FormattedMessage id='SeeAll' /></a>
											</div>
										</div>
									</div>
									<div data-simplebar style={{ maxHeight: '230px' }}>
										{alerts ?
											alerts.map((a) => {
												return (
													<div>
														{!a.read ?
															<a onClick={() => {
																btnMenuRemove()
																history.push('/dashboard/alerts')
															}} className='text-reset notification-item'>
																<div className='media'>
																	<div className='avatar-xs mr-3'>
																		<span className='avatar-title bg-primary rounded-circle font-size-16'>
																			<i className='fa fa-money-bill'></i>
																		</span>
																	</div>
																	<div className='media-body'>
																		<h6 className='mt-0 mb-1'>{a.title}</h6>
																		<div className='font-size-12 text-muted'>
																			<p className='mb-1'>{a.message.substring(0,30) + ' ...'}</p>
																			<p className='mb-0'><i className='mdi mdi-clock-outline'></i>{new Date(a.createdAt!).toLocaleString(locale)}</p>
																		</div>
																	</div>
																</div>
															</a>
															: <div></div>
														}
													</div>
												)
											})
											: <div></div>
										}
									</div>
									<div className='p-2 border-top'>
										<a className='btn btn-sm btn-link font-size-14 btn-block text-center' onClick={() => {
											btnMenuRemove()
											history.push('/dashboard/alerts')
										}}>
											<i className='mdi mdi-arrow-right-circle mr-1'></i> <FormattedMessage id='SeeAll' />
										</a>
									</div>
								</div>
							</div>
							<div className='dropdown d-inline-block'>
								<button type='button' onClick={() => btnMenuRemove()} className='btn header-item waves-effect' id='page-header-user-dropdown' data-toggle='dropdown' aria-haspopup='true' aria-expanded='false'>
									<img className='rounded-circle header-profile-user' src={imgAvatar} alt='Header Avatar' />
									<span className='d-none d-xl-inline-block ml-1'>{user?.name}</span>
									<i className='mdi mdi-chevron-down d-none d-xl-inline-block'></i>
								</button>
								<div className='dropdown-menu dropdown-menu-right'>
									{/* <!-- item--> */}
									{(user?.role !== 'simulatorAdmin') ?
										<a className='dropdown-item' onClick={() => {
											btnMenuRemove()
											history.push('/dashboard/profile')
										}}><i className='bx bx-user font-size-16 align-middle mr-1'></i> <FormattedMessage id='MyAccount' /></a>
										: <div></div>
									}
									<a className='dropdown-item' onClick={() => {
										btnMenuRemove()
										history.push('/dashboard/deposit')
									}}><i className='bx bx-wallet font-size-16 align-middle mr-1'></i> <FormattedMessage id='Wallet' /></a>
									<a className='dropdown-item' onClick={() => history.push('/logout')}><i className='bx bx-lock-open font-size-16 align-middle mr-1'></i> <FormattedMessage id='LockScreen' /></a>
									<div className='dropdown-divider'></div>
									<a className='dropdown-item text-danger' onClick={() => history.push('/logout')}><i className='bx bx-power-off font-size-16 align-middle mr-1 text-danger'></i> <FormattedMessage id='Logout' /></a>
								</div>
							</div>
						</div>
						<div>
							<div className='navbar-brand-box'>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/dashboard')
								}} className='logo logo-dark'>
									<span className='logo-sm'>
										<img src={LogoSmImg} alt='' height='20' />
									</span>
									<span className='logo-lg'>
										<img src={LogoSmImg} alt='' height='17' />
									</span>
								</a>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/dashboard')
								}} className='logo logo-light'>
									<span className='logo-sm'>
										<img src={LogoSmImg} alt='' height='20' />
									</span>
									<span className='logo-lg'>
										<img src={LogoImg} alt='' height='40' />
									</span>
								</a>
							</div>
							<button type='button' onClick={() => btnMenu()} className='btn btn-sm px-3 font-size-16 header-item toggle-btn waves-effect' id='vertical-menu-btn'>
								<i className='fa fa-fw fa-bars'></i>
							</button>
						</div>
					</div>
				</div>
			</header>
		</>
	)
}

export default DHeader

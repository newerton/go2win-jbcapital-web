import React from 'react'
import { Route, Switch } from 'react-router-dom'
import Executions from './Executions'
import Balance from './Balance'
import OpenOrders from './OpenOrders'
import CreateOrders from './CreateOrders'
import HistoryOrders from './HistoryOrders'
import Header from './../../components/DHeader'
import Sidebar from '../../components/DSidebar'
import Exchanges from './Exchanges'
import Profit from './Profit'
import Bots from './Bots'
import DashboardHome from './DashboardHome'
import Cryptocurrencies from './Cryptocurrencies'
import Profile from './Profile'
import Invite from './Invite'
import How from './How'
import RealTimeWatch from './RealTimeWatch'
import Deposit from './Deposit'
import { useDispatch, useSelector } from 'react-redux'
import { IState } from '../../models/state'
import { ActionCreators } from 'mondvision-common'
import { ws } from '../../functions/ws'
// import Errors from './Errors'

const Dashboard: React.FC = () => {

	const { user, botSelected } = useSelector((state: IState) => state)

	const dispatch = useDispatch()

	if (user && !botSelected && user.bots.length !== 0) {
		ws.send(ActionCreators.Server.getBotAllData(user.bots[0].botId))
		dispatch({ type: 'botSelected.Change', botSelected: user.bots[0].botId })
		dispatch({ type: 'exchanges.Change', exchangesSelected: user.bots[0].exchanges })
		dispatch({ type: 'cryptocurrencies.Change', cryptocurrenciesSelected: user.bots[0].cryptocurrencies })
	}
	
	return (
		<>
			<div className='container-fluid'>
				<div id='layout-wrapper'>
					<Header />
					<Sidebar />

					<Switch>
						<Route path='/dashboard' exact component={DashboardHome} />
						<Route path='/dashboard/realtimewatch' component={RealTimeWatch} />
						<Route path='/dashboard/cryptos' component={Cryptocurrencies} />
						<Route path='/dashboard/open-orders' component={OpenOrders} />
						<Route path='/dashboard/create-orders' component={CreateOrders} />
						<Route path='/dashboard/history-orders' component={HistoryOrders} />
						<Route path='/dashboard/balance' component={Balance} />
						<Route path='/dashboard/exchanges' component={Exchanges} />
						<Route path='/dashboard/bots' component={Bots} />
						<Route path='/dashboard/profit' component={Profit} />
						<Route path='/dashboard/executions' component={Executions} />
						{/* <Route path='/dashboard/errors' component={Errors} /> */}
						<Route path='/dashboard/profile' component={Profile} />
						<Route path='/dashboard/invite' component={Invite} />
						<Route path='/dashboard/how' component={How} />
						<Route path='/dashboard/deposit' component={Deposit} />
					</Switch>
					{/* <!-- END layout-wrapper --> */}
				</div>
			</div>
			{/* <div className='right-bar'>
				<div data-simplebar className='h-100'>
					<div className='rightbar-title px-3 py-4'>
						<a href='javascript:void(0);' className='right-bar-toggle float-right'>
							<i className='mdi mdi-close noti-icon'></i>
						</a>
						<h5 className='m-0'>Settings</h5>
					</div>
					<hr className='mt-0' />
					<h6 className='text-center mb-0'>Choose Layouts</h6>
					<div className='p-4'>
						<div className='mb-2'>
							<img src='assets/images/layouts/layout-1.jpg' className='img-fluid img-thumbnail' alt='' />
						</div>
						<div className='custom-control custom-switch mb-3'>
							<input type='checkbox' className='custom-control-input theme-choice' id='light-mode-switch' checked />
							<label className='custom-control-label' htmlFor='light-mode-switch'>Light Mode</label>
						</div>
						<div className='mb-2'>
							<img src='assets/images/layouts/layout-2.jpg' className='img-fluid img-thumbnail' alt='' />
						</div>
						<div className='custom-control custom-switch mb-3'>
							<input type='checkbox' className='custom-control-input theme-choice' id='dark-mode-switch' data-bsStyle='assets/css/bootstrap-dark.min.css' data-appStyle='assets/css/app-dark.min.css' />
							<label className='custom-control-label' htmlFor='dark-mode-switch'>Dark Mode</label>
						</div>
						<div className='mb-2'>
							<img src='assets/images/layouts/layout-3.jpg' className='img-fluid img-thumbnail' alt='' />
						</div>
						<div className='custom-control custom-switch mb-5'>
							<input type='checkbox' className='custom-control-input theme-choice' id='rtl-mode-switch' data-appStyle='assets/css/app-rtl.min.css' />
							<label className='custom-control-label' htmlFor='rtl-mode-switch'>RTL Mode</label>
						</div>
					</div>
				</div>
			</div>
			<div className='rightbar-overlay'></div> */}
		</>
	)
}

export default Dashboard

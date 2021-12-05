import React from 'react'
import { Route, Switch } from 'react-router-dom'
import Executions from './Executions'
import Balance from './Balance'
import HistoryOrders from './HistoryOrders'
import Header from './../../components/DHeader'
import Sidebar from '../../components/DSidebar'
import Exchanges from './Exchanges'
import Profit from './Profit'
import DashboardHome from './DashboardHome'
import Profile from './Profile'
import Deposit from './Deposit'
import { useDispatch, useSelector } from 'react-redux'
import { IState } from '../../models/state'
import { ActionCreators } from 'jbcapital-common'
import { ws } from '../../functions/ws'

const Dashboard: React.FC = () => {

	const { user } = useSelector((state: IState) => state)

	const dispatch = useDispatch()

	if (user) {
		ws.send(ActionCreators.Bot.getBotAllData(user.exchanges[0].botExchangeId))
		dispatch({ type: 'exchanges.Change', exchangesSelected: user.exchanges })
	}
	
	return (
		<>
			<div className='container-fluid'>
				<div id='layout-wrapper'>
					<Header />
					<Sidebar />

					<Switch>
						<Route path='/dashboard' exact component={DashboardHome} />
						<Route path='/dashboard/history-orders' component={HistoryOrders} />
						<Route path='/dashboard/balance' component={Balance} />
						<Route path='/dashboard/exchanges' component={Exchanges} />
						<Route path='/dashboard/profit' component={Profit} />
						<Route path='/dashboard/executions' component={Executions} />
						<Route path='/dashboard/profile' component={Profile} />
						<Route path='/dashboard/deposit' component={Deposit} />
					</Switch>
				</div>
			</div>
		</>
	)
}

export default Dashboard

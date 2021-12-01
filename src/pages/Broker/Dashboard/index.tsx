import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Redirect, Route, Switch } from 'react-router-dom'
import Header from './DHeader'
import Sidebar from './DSidebar'
import { IState } from '../../../models/state'
import DashboardBrokerHome from './DashboardBrokerHome'
import CustomersBroker from './CustomersBroker'
import WalletBroker from './WalletBroker'
import Invite from './Invite'
import Profile from './Profile'
import Suggestions from './Suggestions'
import { ws } from '../../../functions/ws'
import { ActionCreators } from 'mondvision-common'

const BrokerDashboard: React.FC = () => {
	const { user, botData } = useSelector((state: IState) => state)

	const [request, setRequest] = useState(false)

	if (!user) {
		return <Redirect to='/broker' />
	}
	if (user && user.role === 'user') {
		return <Redirect to='/login' />
	}

	if (!botData && !request) {
		setRequest(true)
		ws.send(ActionCreators.Broker.requestStatement())
		ws.send(ActionCreators.Server.getBotAllData(user.bots[0].botId))
	}

	return (
		<>
			<div className='container-fluid'>
				<div id='layout-wrapper'>
					<Header />
					<Sidebar />
					<Switch>
						<Route path='/broker/dashboard' exact component={DashboardBrokerHome} />
						<Route path='/broker/dashboard/customers' exact component={CustomersBroker} />
						<Route path='/broker/dashboard/wallet' exact component={WalletBroker} />
						<Route path='/broker/dashboard/invite' exact component={Invite} />
						<Route path='/broker/dashboard/profile' exact component={Profile} />
						<Route path='/broker/dashboard/suggestions' exact component={Suggestions} />
					</Switch>
				</div>
			</div>
		</>
	)
}

export default BrokerDashboard

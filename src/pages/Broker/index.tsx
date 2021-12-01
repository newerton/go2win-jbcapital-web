import React from 'react'
import { Route, Switch } from 'react-router-dom'
import BrokerDashboard from './Dashboard'
import BrokerLogin from './Login'
import { Logout } from './Logout'
import { PrivateRoute } from './privateRoute'

export const Broker: React.FC = () => {

	return (
		<Switch>
			<Route path='/broker' exact component={BrokerLogin} />
			<Route path='/broker/logout' component={Logout} />
			<PrivateRoute path='/broker/dashboard' component={BrokerDashboard} />
		</Switch>
	)
}
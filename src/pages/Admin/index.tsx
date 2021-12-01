import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { PrivateRoute } from './PrivateRoute'
import { Logout } from './Logout'
import AdminDashboard from './Dashboard'
import AdminLogin from './Login'

export const Admin: React.FC = () => {

	return (
		<Switch>
			<Route path='/admin' exact component={AdminLogin} />
			<Route path='/admin/logout' component={Logout} />
			<PrivateRoute path='/admin/dashboard' component={AdminDashboard} />
		</Switch>
	)
}
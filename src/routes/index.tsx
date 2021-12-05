import React from 'react'
import { Route, Switch } from 'react-router-dom'
import { PrivateRoute } from './../components/privateRoute'
import Dashboard from './../pages/Dashboard'
import { Logout } from './../components/logout'
import Login from './../pages/Login'
import ForgotPassword from './../pages/ForgotPassword'
import CreatePassword from './../pages/CreatePassword'
import Home from './../pages/Home'
import ConfirmEmail from './../components/ConfirmEmail'
import InvalidEmail from './../pages/InvalidEmail'
import EmailConfirmed from './../pages/emailConfirmed'
import Pending from './../pages/Pending'
import Terms from './../pages/Terms'
import Privacy from './../pages/Privacy'
import { Admin } from './../pages/Admin'
import { Broker } from './../pages/Broker'
import Maintenance from '../pages/Maintenance'

const Routes: React.FC = () => {
	return (
		<Switch>
			<Route path='/' exact component={Home} />
			<Route path='/register/:invitecode?' exact component={Home} />
			<Route path='/login' component={Login} />
			<Route path='/logout' component={Logout} />
			<Route path='/maintenance' component={Maintenance} />
			<Route path='/forgotpassword' component={ForgotPassword} />
			<Route path='/resetpassword/:email?/:hash?' component={ConfirmEmail} />
			<Route path='/createpassword' component={CreatePassword} />
			<Route path='/invalid/email' exact component={InvalidEmail} />
			<Route path='/terms' exact component={Terms} />
			<Route path='/privacy' exact component={Privacy} />
			<Route path='/emailconfirmed' exact component={EmailConfirmed} />
			<Route path='/pending' exact component={Pending} />
			<Route path='/admin' component={Admin} />
			{/* <Route path='/broker' component={Broker} /> */}
			<PrivateRoute path='/dashboard' component={Dashboard} />
		</Switch>
	)
}

export default Routes

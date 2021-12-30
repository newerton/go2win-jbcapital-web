import React from 'react'
import { useSelector } from 'react-redux'
import { Redirect, Route, Switch } from 'react-router-dom'
import Header from './DHeader'
import Sidebar from './DSidebar'
import { IState } from '../../../models/state'
import DashboarAdmindHome from './DashboardAdminHome'
import UsersAdmin from './UsersAdmin'
import Alerts from './Alerts'
import AdminTools from './Tools'
import BrokersAdmin from './Brokers'
import WithdrawBinary from './WithdrawBinary'

const AdminDashboard: React.FC = () => {
	const user = useSelector((state: IState) => state.user)

	if (!user) {
		return <Redirect to='/admin' />
	}
	if (user && user.role === 'user') {
		return <Redirect to='/login' />
	}

	return (
		<>
			<div className='container-fluid'>
				<div id='layout-wrapper'>
					<Sidebar />
					<Header />
					<Switch>
						<Route path='/admin/dashboard' exact component={DashboarAdmindHome} />
						<Route path='/admin/dashboard/users' exact component={UsersAdmin} />
						<Route path='/admin/dashboard/alerts' exact component={Alerts} />
						<Route path='/admin/dashboard/tools' exact component={AdminTools} />
						<Route path='/admin/dashboard/brokers' exact component={BrokersAdmin} />
						<Route path='/admin/dashboard/withdrawbinary' exact component={WithdrawBinary} />
					</Switch>
				</div>
			</div>
		</>
	)
}

export default AdminDashboard

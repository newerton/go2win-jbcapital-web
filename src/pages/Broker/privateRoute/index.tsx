import React from 'react'
import { useSelector } from 'react-redux'
import { Redirect, Route } from 'react-router-dom'
import { IState } from '../../../models/state'

export const PrivateRoute = ({ path, component, exact }: { path: string; component: React.FC; exact?: boolean }) => {
	const user = useSelector((state: IState) => state.user)

	if (!user) {
		return <Redirect to='/broker'></Redirect>
	}
	if (user.pendingPayment) {
		return <Redirect to='/pending'></Redirect>
	}

	return <Route path={path} component={component} exact={exact}></Route>
}

import React from 'react'
import { Route, Switch } from 'react-router-dom'
import Executions from './Executions'
import Balance from './Balance'
import Header from './../../components/DHeader'
import Sidebar from '../../components/DSidebar'
import Exchanges from './Exchanges'
import Profit from './Profit'
import DashboardHome from './DashboardHome'
import Profile from './Profile'
import Deposit from './Deposit'
import Strategies from './Strategies'
import Invite from './Invite'
import { useSelector, useDispatch } from 'react-redux'
import { IState } from '../../models/state'
import { ActionCreators, BotData } from 'jbcapital-common'
import { ws } from '../../functions/ws'

const Dashboard: React.FC = () => {

	const { user, botData } = useSelector((state: IState) => state)
	const dispatch = useDispatch()

	if (user && !botData) {
		dispatch(ActionCreators.Bot.listBotData(new BotData()))
		for (const bot of user.exchanges) {
			if (bot.name === 'binaryBTC') {
				ws.send(ActionCreators.Bot.getBotAllData(bot.botExchangeId))
			}
		}
	}
	
	return (
		<>
			<div className='container-fluid'>
				<div id='layout-wrapper'>
					<Header />
					<Sidebar />

					<Switch>
						<Route path='/dashboard' exact component={DashboardHome} />
						<Route path='/dashboard/balance' component={Balance} />
						<Route path='/dashboard/exchanges' component={Exchanges} />
						<Route path='/dashboard/strategies' component={Strategies} />
						<Route path='/dashboard/profit' component={Profit} />
						<Route path='/dashboard/executions' component={Executions} />
						<Route path='/dashboard/profile' component={Profile} />
						<Route path='/dashboard/deposit' component={Deposit} />
						<Route path='/dashboard/invite' component={Invite} />
					</Switch>
				</div>
			</div>
		</>
	)
}

export default Dashboard

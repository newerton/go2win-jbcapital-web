import { ActionCreators } from 'jbcapital-common'
import React from 'react'
import { useDispatch } from 'react-redux'
import { Redirect } from 'react-router-dom'
import { ws } from '../../../functions/ws'

export const Logout: React.FC = () => {
	ws.send(ActionCreators.User.logout())
	const dispatch = useDispatch()
	dispatch(ActionCreators.User.unload())
	dispatch(ActionCreators.Bot.unloadBotAllData())
	dispatch(ActionCreators.Exchanges.unload())
	dispatch(ActionCreators.Alert.unload())
	dispatch(ActionCreators.Broker.unload())
	dispatch({ type: 'exchanges.Change', exchangesSelected: [] })
	return <Redirect to='/broker' />
}

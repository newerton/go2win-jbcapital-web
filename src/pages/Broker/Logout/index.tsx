import { ActionCreators } from 'mondvision-common'
import React from 'react'
import { useDispatch } from 'react-redux'
import { Redirect } from 'react-router-dom'
import { ws } from '../../../functions/ws'

export const Logout: React.FC = () => {
	ws.send(ActionCreators.User.logout())
	const dispatch = useDispatch()
	dispatch(ActionCreators.User.unload())
	dispatch(ActionCreators.Server.unloadBotAllData())
	dispatch(ActionCreators.Exchanges.unload())
	dispatch(ActionCreators.Cryptocurrency.unload())
	dispatch(ActionCreators.Alert.unload())
	dispatch(ActionCreators.Broker.unload())
	dispatch({ type: 'botSelected.Change', botSelected: null })
	dispatch({ type: 'exchanges.Change', exchangesSelected: [] })
	dispatch({ type: 'cryptocurrencies.Change', cryptocurrenciesSelected: [] })
	return <Redirect to='/broker' />
}

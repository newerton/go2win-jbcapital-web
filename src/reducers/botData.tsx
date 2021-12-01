import { IBotData, IServerAction, ServerActionTypes } from 'mondvision-common'

export const botData = (state: IBotData | null = null, action: IServerAction): IBotData | null => {
	switch (action.type) {
		case ServerActionTypes.ListBotData:
			return {
				...action.botData,
			}

		case ServerActionTypes.UpdateBotData:
			if (state === null) {
				return null
			}

			const newState = {
				...state,
			}

			if (action.botData.orders) {
				if (action.botData.orders.length === 1) {
					newState.orders = [...action.botData.orders, ...state.orders]
				} else {
					newState.orders = [...action.botData.orders]
				}
			}

			if (action.botData.errors) {
				newState.errors = [...action.botData.errors, ...state.errors]
			}

			if (action.botData.balances) {
				newState.balances = [...action.botData.balances]
			}

			if (action.botData.profitBot) {
				newState.profitBot = action.botData.profitBot
			}

			if (action.botData.realTimeWatch) {
				newState.realTimeWatch = [...action.botData.realTimeWatch, ...state.realTimeWatch]
			}

			return newState
		
		case ServerActionTypes.UnloadBotAllData:
			return null

		default:
			return state
	}
}

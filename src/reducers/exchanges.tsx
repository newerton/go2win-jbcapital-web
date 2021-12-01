import { ExchangeActionTypes, IBotExchange } from 'mondvision-common'

export const exchanges = (state: IBotExchange[] = [], action: any): IBotExchange[] => {
	switch (action.type) {
		case 'exchanges.Change':
			return action.exchangesSelected
		
		case ExchangeActionTypes.UpdateExchanges:
			if (action.exchanges) {
				return action.exchanges
			}

			return state
		
		case ExchangeActionTypes.Unload:
			return []

		default:
			return state
	}
}

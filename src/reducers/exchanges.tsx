import { ExchangeActionTypes, IBotExchange, IExchangeAction } from 'jbcapital-common'

export const exchanges = (state: IBotExchange[] = [], action: IExchangeAction): IBotExchange[] => {
	switch (action.type) {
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

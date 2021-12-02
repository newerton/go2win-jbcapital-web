import { ICryptocurrency, CryptocurrencyActionTypes } from 'jbcapital-common'

export const cryptocurrencies = (state: ICryptocurrency[] = [], action: any): ICryptocurrency[] => {
	switch (action.type) {
		case 'cryptocurrencies.Change':
			return action.cryptocurrenciesSelected
		
		case CryptocurrencyActionTypes.UpdateCryptocurrency:
			if (action.cryptocurrency) {
				return action.cryptocurrency
			}

			return state

		case CryptocurrencyActionTypes.Unload:
			return []
		
		default:
			return state
	}
}

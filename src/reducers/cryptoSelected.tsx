import { ICryptocurrency } from 'mondvision-common'

export const cryptoSelected = (state: ICryptocurrency | null = null, action: any): ICryptocurrency | null => {
	switch (action.type) {
		case 'cryptoSelected.Change':
			return action.cryptoSelected
		default:
			return state
	}
}

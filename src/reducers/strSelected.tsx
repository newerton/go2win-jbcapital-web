import { IStrategy } from 'jbcapital-common'

export const strSelected = (state: IStrategy | null = null, action: any): IStrategy | null => {
	switch (action.type) {
		case 'strSelected.Change':
			return action.strSelected
		default:
			return state
	}
}

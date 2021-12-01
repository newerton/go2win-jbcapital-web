import { IStrategy } from 'mondvision-common'

export const strSelected = (state: IStrategy | null = null, action: any): IStrategy | null => {
	switch (action.type) {
		case 'strSelected.Change':
			return action.strSelected
		default:
			return state
	}
}

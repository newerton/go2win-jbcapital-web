import { IAlert, IAlertAction, AlertActionTypes } from 'mondvision-common'

export const alerts = (state: IAlert[] = [], action: IAlertAction): IAlert[] => {
	switch (action.type) {
		case AlertActionTypes.Load:
			return action.alerts
		case AlertActionTypes.Unload:
			return []
		default:
			return state
	}
}

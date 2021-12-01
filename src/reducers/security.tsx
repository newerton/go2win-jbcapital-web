import { ActionTypes, ISecurityAction } from 'mondvision-common'
import { ISecurity, Security } from '../models/security'

export const security = (state: ISecurity = new Security(), action: ISecurityAction): ISecurity => {
	switch (action.type) {
		case ActionTypes.Security.LoadAuth:
			return {
				...state,
				secret: action.secret,
			}
		default:
			return state
	}
}

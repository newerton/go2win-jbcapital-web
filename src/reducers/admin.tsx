import { AdminActionTypes, IAdminAction, IAdminData } from 'mondvision-common'

export const admin = (state: IAdminData | null = null, action: IAdminAction): any => {
	switch (action.type) {
		case AdminActionTypes.ResponseUsers:
			return {
				...state,
				users: action.users,
			}
		
		case AdminActionTypes.ResponseUserDetails:
			return {
				...state,
				userDetails: action.user,
			}
		
		case AdminActionTypes.ResponseUsersBots:
			return {
				...state,
				usersBots: action.usersBots,
			}
		
		case AdminActionTypes.Unload:
			return null
		
		default:
			return state
	}
}

import { AdminActionTypes, IAdminAction, IAdminData } from 'jbcapital-common'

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
		
		case AdminActionTypes.BasicAdminData:
			return {
				...state,
				basicData: action.basicData,
			}
		
		case AdminActionTypes.ResponseWithdrawBinary:
			return {
				...state,
				withdrawBinary: action.withdrawBinary,
			}
		
		case AdminActionTypes.ResponseJbBalance:
			return {
				...state,
				jbBalance: action.jbBalance,
			}
		
		case AdminActionTypes.ResponseCustomerPayments:
			return {
				...state,
				customerPayments: action.customerPayments,
			}
		
		case AdminActionTypes.Unload:
			return null
		
		default:
			return state
	}
}

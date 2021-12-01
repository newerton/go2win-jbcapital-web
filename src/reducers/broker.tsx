import { BrokerActionTypes, IBrokerAction, IBrokerData } from 'mondvision-common'

export const broker = (state: IBrokerData | null = null, action: IBrokerAction): any => {
	switch (action.type) {
		case BrokerActionTypes.ResponseCustomersBroker:
			return {
				...state,
				customers: action.customers,
			}
		
		case BrokerActionTypes.ResponseCustomersDetails:
			return {
				...state,
				customerDetails: action.customer,
			}
		
		case BrokerActionTypes.ResponseStatement:
			return {
				...state,
				statement: action.statement,
			}
		case BrokerActionTypes.Unload:
			return null
		
		default:
			return state
	}
}

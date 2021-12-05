import { IBotData, IBotExchange, IOrder, IUser, IAlert, IBrokerData, IAdminData } from 'jbcapital-common'
import { ISecurity } from './security'
export interface IState {
	user: IUser | null
	botData: IBotData | null
	openOrders: IOrder[]
	orderHistory: IOrder[]
	exchanges: IBotExchange[]
	security: ISecurity
	locale: string
	admin: IAdminData | null
	alerts: IAlert[]
	broker: IBrokerData | null
}
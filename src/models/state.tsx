import { IBotData, IBotExchange, IOrder, ICryptocurrency, IUser, IAlert, IBot, IStrategy, IBrokerData, IAdminData } from 'mondvision-common'
import { ISecurity } from './security'
export interface IState {
	user: IUser | null
	botData: IBotData | null
	openOrders: IOrder[]
	orderHistory: IOrder[]
	exchanges: IBotExchange[]
	cryptocurrencies: ICryptocurrency[]
	security: ISecurity
	locale: string
	botSelected: string | null
	realTimeWatch: boolean
	admin: IAdminData | null
	alerts: IAlert[]
	cryptoSelected: ICryptocurrency | null
	strSelected: IStrategy | null
	broker: IBrokerData | null
}

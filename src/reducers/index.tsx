import { combineReducers, createStore } from 'redux'
import { IState } from '../models/state'
import { botData } from './botData'
import { user } from './user'
import { orderHistory } from './orderHistory'
import { openOrders } from './openOrders'
import { exchanges } from './exchanges'
import { cryptocurrencies } from './cryptocurrency'
import { security } from './security'
import { locale } from './locale'
import { realTimeWatch } from './realTimeWatch'
import { admin } from './admin'
import { broker } from './broker'
import { alerts } from './alerts'
import { timeSpan } from 'jbcapital-common'
import { persistStore, persistReducer } from 'redux-persist'
import expireIn from 'redux-persist-transform-expire-in'
import storage from 'redux-persist/lib/storage'
import { Security } from '../models/security'
import { botSelected } from './botSelected'
import { cryptoSelected } from './cryptoSelected'
import { strSelected } from './strSelected'

const expireTime = timeSpan('180m') // expire in 2h
const expirationKey = 'expirationKeyjbcapitalsp'

const reducers = combineReducers<IState>({
	user,
	botData,
	openOrders,
	orderHistory,
	exchanges,
	cryptocurrencies,
	security,
	locale,
	botSelected,
	realTimeWatch,
	admin,
	alerts,
	cryptoSelected,
	strSelected,
	broker,
})

const persistConfig = {
	key: 'jbcapitalsp',
	storage,
	whitelist: ['locale'],
	transforms: [expireIn(expireTime, expirationKey, [])],
}

const persistedReducer = persistReducer(persistConfig, reducers)

const initialState: IState = {
	user: null,
	botData: null,
	openOrders: [],
	orderHistory: [],
	exchanges: [],
	security: new Security(),
	locale: 'pt-BR',
	botSelected: null,
	cryptocurrencies: [],
	realTimeWatch: false,
	admin: null,
	alerts: [],
	cryptoSelected: null,
	strSelected: null,
	broker: null,
}

export const store = createStore(
	persistedReducer,
	initialState,
	(window as any).__REDUX_DEVTOOLS_EXTENSION__ && (window as any).__REDUX_DEVTOOLS_EXTENSION__(),
)

export const persistor = persistStore(store)

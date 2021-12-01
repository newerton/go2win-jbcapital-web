import { IUser, IUserAction, UserActionTypes } from 'mondvision-common'

export const user = (state: IUser | null = null, action: IUserAction): IUser | null => {
	switch (action.type) {
		case UserActionTypes.Load:
			return {
				...action.user,
			}

		case UserActionTypes.Unload:
			return null

		case UserActionTypes.BotSelected:
			if (state === null) {
				return null
			}

			return {
				...state,
				botSelected: action.botId,
			}

		case UserActionTypes.UpdateBots:
			if (state === null) {
				return null
			}

			const newState = {
				...state,
			}

			if (action.bots) {
				newState.bots = [...action.bots]
			}

			return newState

		case UserActionTypes.UpdateExchange:
			if (state === null) {
				return null
			}

			const newBots = [...state.bots]

			const bi = newBots.findIndex((f) => f.botId === action.botId)
			if (bi < 0) {
				return state
			}

			const ei = newBots[bi].exchanges.findIndex((f) => f.name === action.exchange.name)
			if (ei < 0) {
				return state
			}
			newBots[bi].exchanges[ei] = action.exchange

			return {
				...state,
				bots: newBots,
			}

		case UserActionTypes.Update:
			if (state === null) {
				return null
			}

			return {
				...state,
				...action.user,
			}
		
		case UserActionTypes.UpdateUserAccessBot:
			if (state === null) {
				return null
			}

			for (const bot of state.bots) {
				if (bot.botId === action.botId) {
					bot.users = action.userBotAccess
				}
			}

			return state

		default:
			return state
	}
}

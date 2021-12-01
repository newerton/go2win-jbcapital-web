
export const realTimeWatch = (state: boolean = false, action: any): boolean => {
	switch (action.type) {
		case 'realTimeWatch.change':
			return action.realTimeWatch
		default:
			return state
	}
}

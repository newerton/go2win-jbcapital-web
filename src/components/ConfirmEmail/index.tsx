import { ActionTypes, ActionCreators } from 'mondvision-common'
import React from 'react'
import { ws } from '../../functions/ws'

interface IMatchProps {
	email: string
	hash: string
}
export const ConfirmEmail: React.FC = (props: any) => {
	const { email, hash } = props.match.params as IMatchProps
	ws.on(ActionTypes.WS.Open, () => {
		ws.send(ActionCreators.User.checkHashResetPassword(email, hash))
	})

	return (
		<div className='ConfirmEmail'>
		</div>
	)
}

export default ConfirmEmail
import React from 'react'
import { useSelector } from 'react-redux'
import { Redirect } from 'react-router'
import { FormattedMessage } from 'react-intl'
import { IState } from '../../../models/state'
import { Container } from '../../../styles/layouts/components/Dashboard/Executions'
import { PBold } from '../../../styles/modules/p'

const Errors: React.FC = () => {
	const { locale, botData, botSelected } = useSelector((state: IState) => state)

	if (!botSelected) {
		return <Redirect to='/dashboard/bots' />
	}

	return (
		<>
			<Container>
				<h1><FormattedMessage id='Errors' /></h1>
				{/* <Dropdown overlay={Calendar} trigger={['click']}>
					<UserButton type='button'>
						<AiFillFilter />
					</UserButton>
				</Dropdown> */}
			</Container>
			{(botData)
				? (botData.errors)
					? botData.errors.map(e => {
						return (
							<div>
								<PBold>
									<FormattedMessage id='Date' />: {new Date(e.createdAt!).toLocaleString(locale)}
								</PBold>
								<p>{e.message}</p>
							</div>
						)
						})
					: <div></div>
				: <div></div>
			}
		</>
	)
}

export default Errors

import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IState } from '../../../../models/state'
import { useHistory } from 'react-router-dom'
import { ActionCreators } from 'jbcapital-common'
import { ws } from '../../../../functions/ws'
import { FormattedMessage } from 'react-intl'

const Sidebar: React.FC = () => {

	const { user } = useSelector((state: IState) => state)
	
	const dispatch = useDispatch()

	const history = useHistory()

	const btnMenuRemove = async () => {
		document.body.classList.remove('sidebar-enable')
	}

	return (
		<>
			<div className='vertical-menu'>
				<div className='h-100'>
					<div className='user-wid text-center py-4'>
						<div className='user-img'>
							{/* <img src={imgAvatar} alt='' className='avatar-md mx-auto rounded-circle' /> */}
						</div>
						<div className='mt-3'>
							<a onClick={() => {
								btnMenuRemove()
								history.push('/admin/dashboard')
							}} className='text-dark font-weight-medium font-size-16'>{user?.name}</a>
							<p className='text-body mt-1 mb-0 font-size-13'>{user?.email}</p>
						</div>
					</div>
					{/* <!--- Sidemenu --> */}
					<div id='sidebar-menu'>
						{/* <!-- Left Menu Start --> */}
						<ul className='metismenu list-unstyled' id='side-menu'>
							<li className='menu-title'><FormattedMessage id='Menu' /></li>
							<li>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/admin/dashboard')
								}} className='waves-effect'>
									<i className='mdi mdi-monitor-dashboard'></i>
									<span><FormattedMessage id='Dashboard' /></span>
								</a>
							</li>
							<li>
								<a onClick={() => {
									ws.send(ActionCreators.Admin.requestUsers())
									btnMenuRemove()
									history.push('/admin/dashboard/users')
								}} className=' waves-effect'>
									<i className='mdi mdi-wallet-outline'></i>
									<span><FormattedMessage id='Users' /></span>
								</a>
							</li>
							<li>
								<a onClick={() => {
									ws.send(ActionCreators.Admin.requestWithdrawBinary())
									btnMenuRemove()
									history.push('/admin/dashboard/withdrawbinary')
								}} className=' waves-effect'>
									<i className='mdi mdi-wallet-outline'></i>
									<span><FormattedMessage id='WithdrawBinary' /></span>
								</a>
							</li>
							<li>
								<a onClick={() => {
									dispatch(ActionCreators.Admin.responseJbBalance([]))
									ws.send(ActionCreators.Admin.requestJbBalance())
									btnMenuRemove()
									history.push('/admin/dashboard/jbbalance')
								}} className=' waves-effect'>
									<i className='mdi mdi-wallet-outline'></i>
									<span><FormattedMessage id='JBbalance' /></span>
								</a>
							</li>
							<li>
								<a onClick={() => {
									ws.send(ActionCreators.Admin.requestCustomerPayments())
									btnMenuRemove()
									history.push('/admin/dashboard/customerpayments')
								}} className=' waves-effect'>
									<i className='mdi mdi-wallet-outline'></i>
									<span><FormattedMessage id='CustomerPayments' /></span>
								</a>
							</li>
							<li>
								<a onClick={() => {
									ws.send(ActionCreators.Admin.requestUsers())
									btnMenuRemove()
									history.push('/admin/dashboard/brokers')
								}} className=' waves-effect'>
									<i className='mdi mdi-account-group'></i>
									<span><FormattedMessage id='Brokers' /></span>
								</a>
							</li>
							<li>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/admin/dashboard/tools')
								}} className=' waves-effect'>
									<i className='mdi mdi-tools'></i>
									<span><FormattedMessage id='Setup' /></span>
								</a>
							</li>
							<li>
								<a onClick={() => history.push('/admin/logout')} className=' waves-effect'>
									<i className='bx bx-power-off'></i>
									<span><FormattedMessage id='Logout' /></span>
								</a>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</>
	)
}

export default Sidebar

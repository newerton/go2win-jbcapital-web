import React from 'react'
import { useSelector } from 'react-redux'
import { IState } from '../../../../models/state'
import { useHistory } from 'react-router-dom'
import { ActionCreators } from 'mondvision-common'
import { ws } from '../../../../functions/ws'


const Sidebar: React.FC = () => {

	const { user } = useSelector((state: IState) => state)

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
								history.push('/broker/dashboard')
							}} className='text-dark font-weight-medium font-size-16'>{user?.name}</a>
							<p className='text-body mt-1 mb-0 font-size-13'>{user?.email}</p>
						</div>
					</div>
					{/* <!--- Sidemenu --> */}
					<div id='sidebar-menu'>
						{/* <!-- Left Menu Start --> */}
						<ul className='metismenu list-unstyled' id='side-menu'>
							<li className='menu-title'>Menu</li>
							<li>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/broker/dashboard')
								}} className='waves-effect'>
									<i className='mdi mdi-monitor-dashboard'></i>
									<span>Dashboard</span>
								</a>
							</li>
							<li>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/broker/dashboard/wallet')
								}} className=' waves-effect'>
									<i className='mdi mdi-wallet-outline'></i>
									<span>Carteira</span>
								</a>
							</li>
							<li>
								<a onClick={() => {
									ws.send(ActionCreators.Broker.requestCustomersBroker())
									btnMenuRemove()
									history.push('/broker/dashboard/customers')
								}
								} className=' waves-effect'>
									<i className='mdi mdi-account-group'></i>
									<span>Customers</span>
								</a>
							</li>
							{(user?.role === 'admin' || user?.role === 'broker') ?
								<li>
									<a onClick={() => {
										btnMenuRemove()
										history.push('/broker/dashboard/invite')
									}} className=' waves-effect'>
										<i className='mdi mdi-account-plus'></i>
										<span>Invite</span>
									</a>
								</li>
								: <div></div>
							}
							<li>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/broker/dashboard/suggestions')
								}
								} className=' waves-effect'>
									<i className='mdi mdi-exclamation-thick'></i>
									<span>Sugestões</span>
								</a>
							</li>
							<li>
								<a onClick={() => history.push('/broker/logout')} className=' waves-effect'>
									<i className='bx bx-power-off'></i>
									<span>Sair</span>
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

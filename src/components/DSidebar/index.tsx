import React from 'react'
import { useSelector } from 'react-redux'
import imgAvatar from '../../assets/img/logo-sm-dark.png'
import { IState } from '../../models/state'
import { useHistory } from 'react-router-dom'
import { FormattedMessage } from 'react-intl'


const Sidebar: React.FC = () => {

	const { user, botSelected } = useSelector((state: IState) => state)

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
							<img src={imgAvatar} alt='' className='avatar-md mx-auto rounded-circle' />
						</div>
						<div className='mt-3'>
							<a onClick={() => {
								btnMenuRemove()
								history.push('/dashboard')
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
									history.push('/dashboard')
								}} className='waves-effect'>
									<i className='mdi mdi-monitor-dashboard'></i>
									<span><FormattedMessage id='Dashboard' /></span>
								</a>
							</li>
							<li>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/dashboard/deposit')
								}} className=' waves-effect'>
									<i className='mdi mdi-wallet-outline'></i>
									<span><FormattedMessage id='Wallet' /></span>
								</a>
							</li>
							<li>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/dashboard')
								}} className='has-arrow waves-effect'>
									<i className='mdi mdi-robot-vacuum'></i>
									<span>{botSelected ? botSelected : 'Bot'}</span>
								</a>
								<ul className='sub-menu' aria-expanded='false'>
									<li><a onClick={() => {
										btnMenuRemove()
										history.push('/dashboard/exchanges')
									}}><FormattedMessage id='Exchanges' /></a></li>
									<li><a onClick={() => {
										btnMenuRemove()
										history.push('/dashboard/cryptos')
									}}><FormattedMessage id='Cryptocurrencies' /></a></li>
									<li><a onClick={() => {
										btnMenuRemove()
										history.push('/dashboard/balance')
									}}><FormattedMessage id='Balances' /></a></li>
									<li><a onClick={() => {
										btnMenuRemove()
										history.push('/dashboard/realtimewatch')
									}}><FormattedMessage id='RealTimeWatching' /></a></li>
								</ul>
							</li>
							<li>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/dashboard')
								}} className='has-arrow waves-effect'>
									<i className='mdi mdi-clipboard-list-outline'></i>
									<span><FormattedMessage id='Reports' /></span>
								</a>
								<ul className='sub-menu' aria-expanded='false'>
									<li><a onClick={() => {
										btnMenuRemove()
										history.push('/dashboard/profit')
									}}><FormattedMessage id='Profit' /></a></li>
									<li><a onClick={() => {
										btnMenuRemove()
										history.push('/dashboard/executions')
									}}><FormattedMessage id='StrategyExecutions' /></a></li>
								</ul>
							</li>
							<li>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/dashboard')
								}} className='has-arrow waves-effect'>
									<i className='mdi mdi-file'></i>
									<span><FormattedMessage id='Orders' /></span>
								</a>
								<ul className='sub-menu' aria-expanded='false'>
									<li><a onClick={() => {
										btnMenuRemove()
										history.push('/dashboard/open-orders')
									}}><FormattedMessage id='OpenOrders' /></a></li>
									<li><a onClick={() => {
										btnMenuRemove()
										history.push('/dashboard/history-orders')
									}}><FormattedMessage id='HistoryOrders' /></a></li>
									<li><a onClick={() => {
										btnMenuRemove()
										history.push('/dashboard/create-orders')
									}}><FormattedMessage id='CreateManualOrder' /></a></li>
								</ul>
							</li>
							<li>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/dashboard/bots')
								}} className=' waves-effect'>
									<i className='mdi mdi-robot'></i>
									<span><FormattedMessage id='Bots' /></span>
								</a>
							</li>
							{(user?.role === 'admin' || user?.role === 'broker') ?
								<li>
									<a onClick={() => {
										btnMenuRemove()
										history.push('/dashboard/invite')
									}} className=' waves-effect'>
										<i className='mdi mdi-account-plus'></i>
										<span><FormattedMessage id='Invite' /></span>
									</a>
								</li>
								: <div></div>
							}
							<li>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/dashboard')
								}} className=' waves-effect'>
								{/* <a onClick={() => history.push('/dashboard/how')} className=' waves-effect'> */}
									<i className='mdi mdi-help-circle-outline'></i>
									<span><FormattedMessage id='Help' /></span>
								</a>
							</li>
							<li>
								<a onClick={() => {
									btnMenuRemove()
									history.push('/logout')
								}} className=' waves-effect'>
									<i className='bx bx-power-off'></i>
									<span><FormattedMessage id='Logout' /></span>
								</a>
							</li>
						</ul>
					</div>
					{/* <!-- Sidebar --> */}
				</div>
			</div>
		</>
	)
}

export default Sidebar

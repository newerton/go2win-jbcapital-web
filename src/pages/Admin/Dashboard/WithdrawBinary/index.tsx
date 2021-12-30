import React from 'react'
import { useSelector } from 'react-redux'
import { IState } from '../../../../models/state'
import FooterDashboard from '../../../../components/FooterDashboard'
import { Table } from 'antd'
import Column from 'antd/lib/table/Column'
import { FormattedMessage } from 'react-intl'

const WithdrawBinary: React.FC = () => {

	const { admin } = useSelector((state: IState) => state)

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='TotalWithdrawBinary' /></h4>
								<div className='page-title-right'>
								</div>
							</div>
						</div>
					</div>
					<div className='row'>
						<div className='col-xl-12'>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='col-12'>
											<div className='card'>
												<div className='card-body'>
													<div className='timeline-count mt-2'>
														<div className='row'>
															<div className='table-responsive mt-0'>
																<Table dataSource={admin?.withdrawBinary}>
																	<Column title={<FormattedMessage id='Name' />} dataIndex='name' key='name' />
																	<Column title={<FormattedMessage id='Email' />} dataIndex='email' key='email' />
																	<Column title={<FormattedMessage id='TotalWithdrawBinary' />} dataIndex='totalWithdrawBinary' key='totalWithdrawBinary' />
																</Table>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className='d-none d-block d-lg-none mt-5'>
						<div className='row'>
							<div className='col'>
								<FooterDashboard />
							</div>
						</div>
					</div>
				</div>
				<div className='d-none d-lg-block'>
					<FooterDashboard />
				</div>
			</div>
		</>
	)
}

export default WithdrawBinary
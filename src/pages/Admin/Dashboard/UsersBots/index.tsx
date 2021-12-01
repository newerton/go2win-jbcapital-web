import React from 'react'
import { useSelector } from 'react-redux'
import { IState } from '../../../../models/state'
import FooterDashboard from '../../../../components/FooterDashboard'
import { Table, Tag } from 'antd'
import Column from 'antd/lib/table/Column'
import { FormattedMessage } from 'react-intl'
import { v4 as uuid } from 'uuid'

const UsersBots: React.FC = () => {

	const { admin } = useSelector((state: IState) => state)

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='UsersBots' /></h4>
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
																<Table dataSource={admin?.usersBots}>
																	<Column title={<FormattedMessage id='Name' />} dataIndex='name' key='name' />
																	<Column title={<FormattedMessage id='BotId' />} dataIndex='botId' key='botId' />
																	<Column title={<FormattedMessage id='Email' />} dataIndex='email' key='email' />
																	<Column
																		title={<FormattedMessage id=' Status' />}
																		dataIndex='botStatus'
																		key='botStatus'
																		render={(tag: boolean) => {
																			let color = ''
																			if (!tag) {
																				color = 'volcano'
																			} else {
																				color = 'green'
																			}

																			return (
																				<Tag color={color} key={uuid()}>
																					{tag ? < FormattedMessage id='Running' /> : < FormattedMessage id='Stopped' />}
																				</Tag>
																			)
																		}}
																	/>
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

export default UsersBots
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { IState } from '../../../../models/state'
import FooterDashboard from '../../../../components/FooterDashboard'
import { Button, Table } from 'antd'
import Column from 'antd/lib/table/Column'
import { FormattedMessage } from 'react-intl'
import { Container } from '../../../../styles/modules/form'
import { timeSpan } from 'jbcapital-common'

const CustomerPayments: React.FC = () => {

	const { admin, locale } = useSelector((state: IState) => state)
	const [customerPayments, setCustomerPayments] = useState(admin?.customerPayments)

	useEffect(() => {
		if (!customerPayments) {
			setCustomerPayments(admin?.customerPayments)
		}
	}, [admin, customerPayments])

	const filterDate = async (filter: string) => {
		if (filter) {
			const newFiltered = admin?.customerPayments.filter(item => (new Date(item.date)) >= new Date(Date.now() - timeSpan(filter + 'd')))
			setCustomerPayments(newFiltered)
			return
		}
		setCustomerPayments(admin?.customerPayments)
		return
	}

	return (
		<>
			<div className='main-content'>
				<div className='page-content'>
					<div className='row'>
						<div className='col-12'>
							<div className='page-title-box d-flex align-items-center justify-content-between'>
								<h4 className='page-title mb-0 font-size-18'><FormattedMessage id='CustomerPayments' /></h4>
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
										<div className='col-xl-3 m-1'>
											<Container>
												<Button className='btn btn-secondary btn-block waves-effect waves-light' id='buttonLogin' htmlType='submit' onClick={() => filterDate('7')}>
													<FormattedMessage id='Last7Days' />
												</Button>
											</Container>
										</div>
										<div className='col-xl-3 m-1'>
											<Container>
												<Button className='btn btn-secondary btn-block waves-effect waves-light' id='buttonLogin' htmlType='submit' onClick={() => filterDate('30')}>
													<FormattedMessage id='Last30Days' />
												</Button>
											</Container>
										</div>
										<div className='col-xl-3 m-1'>
											<Container>
												<Button className='btn btn-secondary btn-block waves-effect waves-light' id='buttonLogin' htmlType='submit' onClick={() => filterDate('')}>
													<FormattedMessage id='All' />
												</Button>
											</Container>
										</div>
									</div>
								</div>
							</div>
							<div className='card'>
								<div className='card-body'>
									<div className='row'>
										<div className='table-responsive mt-0'>
											<Table dataSource={customerPayments}>
												<Column title={<FormattedMessage id='Date' />} dataIndex='date' key='date'
													render={(text, record: any) => (new Date(record.date).toLocaleDateString(locale))}
												/>
												<Column title={<FormattedMessage id='Name' />} dataIndex='name' key='name' />
												<Column title={<FormattedMessage id='Amount' />} dataIndex='amount' key='amount' />
											</Table>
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

export default CustomerPayments
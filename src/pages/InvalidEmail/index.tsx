import React from 'react'
import { useSelector } from 'react-redux'
import { Redirect } from 'react-router-dom'
import { IState } from '../../models/state'
import { FormattedMessage } from 'react-intl'
import logoImg from './../../assets/img/logo-sm-dark.png'
import { Button } from 'antd'
import { Container } from '../../styles/modules/form'
import LanguageChange from '../../components/LanguageChange'

const InvalidEmail: React.FC = () => {

	const user = useSelector((state: IState) => state.user)

	if (user !== null) {
		return <Redirect to='/dashboard'></Redirect>
	}

	return (
		<>
			<div className='account-pages my-5 pt-sm-5'>
				<div className='container'>
					<div className='row justify-content-center'>
						<div className='col-md-8 col-lg-6 col-xl-5'>
							<LanguageChange />
							<div className='card overflow-hidden'>
								<div className='bg-login text-center'>
									<div className='bg-login-overlay'></div>
									<div className='position-relative'>
										<h5 className='text-white font-size-20'><FormattedMessage id='InvalidEmail' /></h5>
										<p className='text-white-50 mb-0'><FormattedMessage id='TryAgainCheckEmail' /></p>
										<a href='/login' className='logo logo-admin mt-4'>
											<img src={logoImg} alt='' height='30' />
										</a>
									</div>
								</div>
								<div className='card-body pt-5'>
									<div className='p-2'>
										<div className='mt-2'>
											<Container>
												<Button href='/login' className='btn btn-danger btn-block waves-effect waves-light'> <i className='mdi mdi-login-variant'></i> <FormattedMessage id='AccessAccount' /></Button>
											</Container>
										</div>
									</div>
								</div>
							</div>
							<div className='mt-5 text-center'>
								<p><FormattedMessage id='StillDontHaveAccount' /><a href='/' className='font-weight-medium text-primary'><FormattedMessage id='RegisterNow' /></a> </p>
								<p>© 2021 JBCapitalsp</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default InvalidEmail

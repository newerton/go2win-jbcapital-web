import React from 'react'
import fBR from '../../assets/img/flags/brazil.gif'
import fUS from '../../assets/img/flags/us.jpg'
import fES from '../../assets/img/flags/spain.jpg'
import { useSelector, useDispatch } from 'react-redux'
import { IState } from '../../models/state'

const LanguageChange: React.FC = () => {

	const { locale } = useSelector((state: IState) => state)
	const dispatch = useDispatch()
	
	const changeLanguage = async (localeNew: any) => {
		dispatch({ type: 'locale.change', locale: localeNew })
	}

	return (
		<>
			<div className='m-0 d-flex justify-content-end'>
				<div className='dropdown d-inline-block'>
					<button type='button' className='btn p-1 waves-effect' data-toggle='dropdown' aria-haspopup='true' aria-expanded='false'>
						{locale === 'pt-BR' ?
							<img className='' src={fBR} alt='Header Language' height='16' />
							: locale === 'en-US' ?
								<img className='' src={fUS} alt='Header Language' height='16' />
								: <img className='' src={fES} alt='Header Language' height='16' />
						}
					</button>
					<div className='dropdown-menu dropdown-menu-right'>
						<button onClick={() => changeLanguage('pt-BR')} className='dropdown-item notify-item'>
							<img src={fBR} alt='user-image' className='mr-1' height='12' /> <span className='align-middle'>Português</span>
						</button>
						<button onClick={() => changeLanguage('en-US')} className='dropdown-item notify-item'>
							<img src={fUS} alt='user-image' className='mr-1' height='12' /> <span className='align-middle'>English</span>
						</button>
						<button onClick={() => changeLanguage('es-ES')}  className='dropdown-item notify-item'>
							<img src={fES} alt='user-image' className='mr-1' height='12' /> <span className='align-middle'>Español</span>
						</button>
					</div>
				</div>
			</div>
		</>
	)
}

export default LanguageChange

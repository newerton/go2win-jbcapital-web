import React from 'react'
import { Router } from 'react-router-dom'
import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer } from 'react-toastify'
import { ThemeProvider } from 'styled-components'
import Routes from './routes'
import GlobalStyle from './styles/base/global'
import { Default } from './styles/theme'
import { createBrowserHistory } from 'history'
import { useSelector } from 'react-redux'

import { I18nProvider } from './i18n'
import { IState } from './models/state'

export const history = createBrowserHistory()

export const App: React.FC = () => {
	const { locale } = useSelector((state: IState) => state)

	return (
		<>
			<I18nProvider locale={locale}>
				<Router history={history}>
					<ThemeProvider theme={Default}>
						<Routes />
						<ToastContainer />
					</ThemeProvider>
					<GlobalStyle />
				</Router>
			</I18nProvider>
		</>
	)
}

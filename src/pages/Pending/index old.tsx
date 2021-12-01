import React, { useState } from 'react'
import logo from './../../assets/img/logo.png'
import { useSelector } from 'react-redux'
import { Formik, Form as FormikForm, Field } from 'formik'
import { IState } from '../../models/state'
import { PlansContainer, PlansItem, PlansList, PlansListItem, PlansValue, ContainerPending, PendingField, PendingSubmit, PendingLogo, PendingSubmitBox } from './../../styles/layouts/pending'
import { toast } from 'react-toastify'
import { ActionCreators } from 'mondvision-common'
import { ws } from '../../functions/ws'
import { Modal, Switch } from 'antd'
import { Redirect } from 'react-router-dom'
import { history } from '../../App'
import { PBold } from '../../styles/modules/p'
import { QRCodeImg, UsdtImg } from './../../styles/layouts/components/Dashboard/TwoFA'
import Usdt from './../../assets/img/usdt.jpg'

const Pending: React.FC = () => {

	const user = useSelector((state: IState) => state.user)
	const [isAnual, setisAnual] = useState(false)
	const [isShared, setisShared] = useState(false)
	const [isTest, setisTest] = useState(false)
	let isModalVisible = false
	
	if (!user) {
		return <Redirect to='/login' />
	}

	if (user.wallet && user.wallet.statement && user.wallet.statement.filter(p => !p.hash).length > 0) {
		isModalVisible = true
	}

	const selectPlan = async (opt: string) => {
		switch (opt) {
			case '1':
				setisAnual(true)
				setisShared(false)
				setisTest(false)
				break
			case '2':
				setisAnual(false)
				setisShared(true)
				setisTest(false)
				break
			case '3':
				setisAnual(false)
				setisShared(false)
				setisTest(true)
				break
			default: return
		}
	}

	const onSubmit = async (v: any) => {
		const { botId } = v
		try {
			const option = isAnual ? 1 : isShared ? 2 : isTest ? 3 : 0

			if (option === 0) {
				toast.error('Selecione um plano!', {
					position: 'top-right',
					autoClose: 5000,
					hideProgressBar: false,
					closeOnClick: true,
					pauseOnHover: true,
					draggable: true,
					progress: undefined,
				})
				return
			}

			if (!botId && (option === 1 || option === 2)) {
				toast.error('Escolha um nome para seu robô!', {
					position: 'top-right',
					autoClose: 5000,
					hideProgressBar: false,
					closeOnClick: true,
					pauseOnHover: true,
					draggable: true,
					progress: undefined,
				})
				return
			}

			ws.send(ActionCreators.Register.selectPlan(botId,option))
		} catch (e) {
			toast.error('Tente novamente mais tarde!', {
				position: 'top-right',
				autoClose: 5000,
				hideProgressBar: false,
				closeOnClick: true,
				pauseOnHover: true,
				draggable: true,
				progress: undefined,
			})
		}
	}

	const PaymentWalletModal: React.FC = () => {

		const qrCodeUrlBase = 'https://chart.googleapis.com/chart?chs=200x200&chld=M%7C0&cht=qr&chl='
		let wallet = ''
		let amount = 0
		let qrCodeUrl = ''
		if (user.wallet && user.wallet.statement && user.wallet.statement.length > 0) {
			for (const st of user.wallet.statement) {
				if (!st.hash) {
					wallet = st.wallet
					amount = st.amount
					qrCodeUrl = qrCodeUrlBase + encodeURIComponent(wallet)
				}
			}
		}
		
		return (
			<Modal
				title='Pagamento pendente'
				visible={isModalVisible}
				centered
				footer={[]}
				onCancel={() => history.push('/logout')}
			>
				{(wallet !== '' && amount !== 0 && qrCodeUrl !== '') ?
						<div>
						<PBold size='1.5' align='center'>Envie um valor, de acordo com o seu saldo na exchange, mais a anuidade, para a
							wallet abaixo através da rede TRC20 para abastecer seu robô de créditos e passar a operar</PBold>
							<PBold size='' align='center'>Valor sugerido: {amount} USDT</PBold>
							<PBold size='' align='center'>Consulte seu broker para o melhor valor de acordo com seu saldo</PBold>
							<PBold size='' align='center'>{wallet}</PBold>
						</div>
					: <PBold size='0.9' align='center'>Erro ao gerar a carteira, por favor tente mais tarde!</PBold>
				}
				<ContainerPending>
					<UsdtImg src={Usdt} alt='Usdt' />
				</ContainerPending>
				<ContainerPending>
					<QRCodeImg src={qrCodeUrl} alt='QR Code' />
				</ContainerPending>
				<br /><br />
				<p>Seu pagamento pode levar até 24 horas para ser confirmado. Enviaremos um email de confirmação.</p>
			</Modal>
		)
	}
	
	return (
		<>
			<ContainerPending>
				<Formik
					onSubmit={(v) => onSubmit(v)}
					initialValues={{ botId: '' }}
					render={({ }) => (
						<>
							<FormikForm>
								<PendingLogo>
									<img src={logo} alt='' />
								</PendingLogo>
								<PendingField>
									<label>Nome para o seu robô</label>
									<Field
										type='text'
										name='botId'
										placeholder='Nome do Bot'
									/>
								</PendingField>
								<PlansContainer>
									<PlansItem>
										<h1>Anual</h1>
										<PlansValue>
											<h2>100 USDT</h2>
											<h3>/ano</h3>
										</PlansValue>
										<PlansList>
											<PlansListItem on={true}>Acesso a todas as estratégias da</PlansListItem>
											<PlansListItem on={true}>plataforma e copy trade habilitado.</PlansListItem>
											<PlansListItem on={true}>Os melhores traders do mercado estão aqui.</PlansListItem>
										</PlansList>
										<Switch defaultChecked={isAnual} checked={isAnual} onChange={() => selectPlan('1')} />
									</PlansItem>
								</PlansContainer>
								<PendingSubmitBox>
									<PendingSubmit type='submit'>OK</PendingSubmit>
								</PendingSubmitBox>
							</FormikForm>
						</>
					)}
				/>
				<PaymentWalletModal />
			</ContainerPending>
		</>
	)
}

export default Pending

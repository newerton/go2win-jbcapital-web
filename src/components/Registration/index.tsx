import React, { useState } from 'react'
import { toast } from 'react-toastify'
import PasswordStrengthBar from 'react-password-strength-bar'
import { ws } from '../../functions/ws'
import { ActionCreators } from 'mondvision-common'
import logoImg from './../../assets/img/logo-sm-dark.png'
import { FormattedMessage } from 'react-intl'
import { Form, Input, Button } from 'antd'
import { Container } from '../../styles/modules/form'
import LanguageChange from '../LanguageChange'
import { useDispatch, useSelector } from 'react-redux'
import { IState } from '../../models/state'

const Registration: React.FC = () => {

    const [pass, setPassword] = useState('')
    const [score, setScore] = useState(0)

    const locale = useSelector((state: IState) => state.locale)

    const dispatch = useDispatch()
    if (locale !== 'pt-BR' && locale !== 'en-US' && locale !== 'es-ES') {
        dispatch({ type: 'locale.change', locale: 'pt-BR' })
    }

    const register = (values: any) => {
        const sendButton = document.getElementById('buttonRegister') as HTMLButtonElement

        if (values.password !== values.confirmPassword) {
            toast.error('Password does not match', {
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
        if (score < 2) {
            toast.error('Please, choose a stronger password', {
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
        ws.send(ActionCreators.Register.create(values))
        form.resetFields()
        setPassword('')
        sendButton.disabled = true
    }

    const [form] = Form.useForm()

    return (
        <>
            <Container>
                <div className='account-pages my-5 pt-sm-5'>
                    <div className='container'>
                        <div className='row justify-content-center'>
                            <div className='col-md-8 col-lg-6 col-xl-5'>
                                <LanguageChange />
                                <div className='card overflow-hidden'>
                                    <div className='bg-login text-center'>
                                        <div className='bg-login-overlay'></div>
                                        <div className='position-relative'>
                                            <h5 className='text-white font-size-20'><FormattedMessage id='OpenYourAccount' /></h5>
                                            <p className='text-white-50 mb-0'><FormattedMessage id='FillFormYourInfo' /></p>
                                            <a href='/login' className='logo logo-admin mt-4'>
                                                <img src={logoImg} alt='' height='30' />
                                            </a>
                                        </div>
                                    </div>
                                    <div className='card-body pt-5'>
                                        <div className='p-2'>
                                            <Form
                                                form={form}
                                                className='form-horizontal'
                                                onFinish={register}
                                                layout='vertical'
                                                requiredMark={false}
                                                initialValues={{ name: '', email: '', phone: '', password: '', confirmPassword: '' }}
                                            >
                                                <Form.Item style={{ margin: '0', marginBottom: '0.7rem' }} label={<FormattedMessage id='Name' />} name='name' rules={[{ required: true, message: <FormattedMessage id='ErrorName' /> },]}>
                                                    <Input className='form-control' style={{ border: '1px solid #ced4da', borderRadius: '.25rem' }} />
                                                </Form.Item>
                                                <Form.Item style={{ margin: '0', marginBottom: '0.7rem' }} label={<FormattedMessage id='Email' />} name='email' rules={[{ type: 'email' }, { required: true, message: <FormattedMessage id='ErrorEmail' />  },]}>
                                                    <Input className='form-control' style={{ border: '1px solid #ced4da', borderRadius: '.25rem' }} />
                                                </Form.Item>
                                                {/* <Form.Item style={{ margin: '0', marginBottom: '0.7rem' }} label={<FormattedMessage id='CPF' />} name='CPF' rules={[{ required: true, message: <FormattedMessage id='ErrorCPF' />  },]}>
                                                    <Input className='form-control' style={{ border: '1px solid #ced4da', borderRadius: '.25rem' }} />
                                                </Form.Item> */}
                                                <Form.Item style={{ margin: '0', marginBottom: '0.7rem' }} label={<FormattedMessage id='Phone' />} name='phone' rules={[{ required: true, message: <FormattedMessage id='ErrorPhone' /> }, { max: 9999999999999, message: <FormattedMessage id='ErrorCharacterLimit' />  },]}>
                                                    <Input className='form-control' style={{ border: '1px solid #ced4da', borderRadius: '.25rem' }} />
                                                </Form.Item>
                                                <Form.Item style={{ margin: '0', marginBottom: '0.7rem' }} label={<FormattedMessage id='Password' />} name='password' rules={[{ required: true, message: <FormattedMessage id='ErrorPassword' /> },]}>
                                                    <Input.Password id='passInput' className='form-control' style={{ border: '1px solid #ced4da', borderRadius: '.25rem' }} onChange={(e) => setPassword(e.target.value)} />
                                                </Form.Item>
                                                <PasswordStrengthBar minLength={8} password={pass} onChangeScore={(newScore) => setScore(newScore)} />
                                                <Form.Item style={{ margin: '0', marginBottom: '0.7rem' }} label={<FormattedMessage id='ConfirmPassword' />} name='confirmPassword' rules={[{ required: true, message: <FormattedMessage id='ErrorPassword' /> },]}>
                                                    <Input.Password id='passInput' className='form-control' style={{ border: '1px solid #ced4da', borderRadius: '.25rem' }} />
                                                </Form.Item>
                                                <Form.Item className='mt-2'>
                                                    <Button className='btn btn-primary btn-block waves-effect waves-light' id='buttonRegister' htmlType='submit'>
                                                        <FormattedMessage id='Register' />
                                                    </Button>
                                                </Form.Item>
                                                <div className='mt-2'>
                                                    <Button href='/login' className='btn btn-danger btn-block waves-effect waves-light'> <i className='mdi mdi-login-variant'></i><FormattedMessage id='AccessAccount' /></Button>
                                                </div>
                                                <div className='mt-4 text-center'>
                                                    <p className='mb-0'><FormattedMessage id='ClickAcceptTerms' /> <a href='/terms' className='text-primary'><FormattedMessage id='TermsOfUse' /></a></p>
                                                </div>
                                            </Form>
                                        </div>
                                    </div>
                                </div>
                                <div className='mt-5 text-center'>
                                    <p><FormattedMessage id='AlreadyHaveAccount' /><a href='/login' className='font-weight-medium text-primary'><FormattedMessage id='Enter' /></a> </p>
                                    <p>© 2021 MondVision</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </>
    )
}

export default Registration

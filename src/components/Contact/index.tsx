import React from 'react'
import VetorImage from './../../assets/img/contact.png'
import { Form, Input, Button } from 'antd'
import { ContainerMain } from './../../styles/modules/main'
import { Container, RegisterImage, RegisterForm } from './../../styles/layouts/registration'
import { Title } from '../../styles/modules/title'
import { LinkStyle } from '../../styles/modules/link'
import { ws } from '../../functions/ws'
import { ActionCreators } from 'mondvision-common'

const Contact: React.FC = () => {

    const sendMessage = (f: any) => {
        const sendButton = document.getElementById('buttonMessage') as HTMLButtonElement
        sendButton.disabled = true

        ws.send(ActionCreators.Register.message(f.email, f.subject, f.message))
    }

    const [form] = Form.useForm()

    return (
        <>
            <ContainerMain id='contact'>
                <Container>
                    <RegisterForm>
                        <Title><span>Contato</span></Title>
                        <Form form={form} onFinish={sendMessage} layout='vertical' initialValues={{ email: '', subject: '', message: '' }}>
                            <Form.Item style={{ margin: '0', marginBottom: '0.7rem' }} name='email' label='Seu email para contato' rules={[{ type: 'email' },{ required: true, message: 'Por favor, insira seu email!' },]}>
                                <Input />
                            </Form.Item>
                            <Form.Item  style={{ margin: '0', marginBottom: '0.7rem' }} name='subject' label='Assunto' rules={[{ required: true, message: 'Por favor, insira o assunto!' },]}>
                                <Input />
                            </Form.Item>
                            <Form.Item style={{ margin: '0', marginBottom: '0.7rem' }} name='message' label='Mensagem' rules={[{ required: true, message: 'Por favor, insira uma mensagem!' },]}>
                                <Input.TextArea />
                            </Form.Item>
                            <Form.Item>
                                <LinkStyle>
                                    <Button id='buttonMessage' htmlType='submit'>
                                        Enviar
                                    </Button>
                                </LinkStyle>
                            </Form.Item>
                        </Form>
                    </RegisterForm>
                    <RegisterImage>
                        <img src={VetorImage} alt='Icon' />
                    </RegisterImage>
                </Container>
            </ContainerMain>
        </>
    )
}

export default Contact

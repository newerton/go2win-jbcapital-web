import React from 'react'

import imgBinance from './../../assets/img/binance_yellow.png'
import imgPoloniex from './../../assets/img/poloniex.png'
import imgKucoin from './../../assets/img/kucoin.png'
import imgExmo from './../../assets/img/exmo.png'
import imgKraken from './../../assets/img/kraken.png'
import imgCex from './../../assets/img/cex.png'
import imgBitumb from './../../assets/img/bithumb.png'

import IconBTC from './../../assets/svg/How/criptomoeda.svg'
import IconEthe from './../../assets/svg/How/criptomoeda2.svg'
import IconLite from './../../assets/svg/How/litecoin.svg'

import { ContainerMain } from './../../styles/modules/main'
import { P } from './../../styles/modules/p'
import { LinkStyle } from './../../styles/modules/link'
import { Container, HowIcons, HowIconsCoins, Title } from './../../styles/layouts/how'

const How: React.FC = () => {
    return (
        <>
            <ContainerMain id='how'>
                <Container>
                    <Title>
                        Como <span>Funciona</span>
                    </Title>
                    <P size='1.2'>
                        1. Escolha seu plano, <span>faça seu cadastro e conecte</span> com até 7 exchanges
                    </P>
                    <HowIcons>
                        <HowIcons>
                            <img src={imgBinance} alt='Icon' />
                            <img src={imgPoloniex} alt='Icon' />
                            <img src={imgKucoin} alt='Icon' />
                            <img src={imgKraken} alt='Icon' />
                            <img src={imgExmo} alt='Icon' />
                            <img src={imgCex} alt='Icon' />
                            <img src={imgBitumb} alt='Icon' />
                        </HowIcons>
                        <HowIconsCoins>
                            <img src={IconBTC} alt='Icon' />
                            <img src={IconEthe} alt='Icon' />
                            <img src={IconLite} alt='Icon' />
                        </HowIconsCoins>
                    </HowIcons>
                    <P size='1.2'>
                        2. <span>Configure</span> suas estratégias ou siga traders, decida quais estratégias utilizar e em
                        quais exchanges utilizar.
                    </P>
                    <P size='1.2'>
                        3. <span>Posicione suas moedas nas exchanges</span> de acordo com as estratégias ou cópias (sugestões
                        previstas dentro da aplicação).
                    </P>
                    <P size='1.2'>
                        4. <span>Inicie suas execuções</span> e receba alertas sempre que precisar tomar alguma ação 
                        dependendo das estratégias ou cópias
                    </P>
                    {/* <LinkStyle style={{ marginTop: '2.5rem' }}>
                        <a href='#register'>Registrar Agora</a>
                    </LinkStyle> */}
                </Container>
            </ContainerMain>
        </>
    )
}

export default How

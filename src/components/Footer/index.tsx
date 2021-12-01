import React from 'react'
import { FormattedMessage } from 'react-intl'

import { Container, FotLink } from './../../styles/layouts/footer'

const Footer: React.FC = () => {
    return (
        <>
            <Container>
                <FotLink href='/terms'><FormattedMessage id='TermsOfUse' /></FotLink>
                <FotLink href='/privacy'><FormattedMessage id='PrivacyPolicy' /></FotLink>
                <FotLink href='/#contact'><FormattedMessage id='Contact' /></FotLink>
            </Container>
        </>
    )
}

export default Footer

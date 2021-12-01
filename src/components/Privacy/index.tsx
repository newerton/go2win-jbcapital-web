import React from 'react'

import { PrivacyText, Container } from '../../styles/layouts/privacy'
import { ContainerMain } from '../../styles/modules/main'
import { PDark } from '../../styles/modules/p'
import { Title } from '../../styles/modules/title'

const PrivacyComp: React.FC = () => {
	return (
		<>
			<ContainerMain>
				<Container>
					<PrivacyText>
						<Title size='1.7'><span>1. Introduction</span></Title>
						<PDark size='1'>
							As part of our daily business operations, we collect personal information from our clients and
							prospective clients in order to provide them with our products and services, and ensure that we
							can meet their needs when providing these products and services, as well as when providing them
							with any respective information.
							<br />
							Our Privacy Notice is reviewed regularly to ensure that any new obligations and technologies,
							as well as any changes to our business operations and practices are taken into consideration,
							as well as that it remains abreast of the changing regulatory environment. Any personal information
							we hold will be governed by our most recent Privacy Notice.
						</PDark>
						<Title size='1.7'><span>2. Definitions</span></Title>
						<PDark size='1'>
							As used herein, the following terms are defined as follows:
							<br /><br />
							2.1 Mond Vision account means a user-accessible account offered by Mond Vision, this website, to report
							activities in cryptocurrency exchanges accounts provided by customer through private keys accesses using APIs
							and offer rewards beyond what is already been agreed according to customer plan selected.
							<br /><br />
							2.2 Cryptocurrency exchanges accounts means a user-accessible account in a third-party service provider,
							which is used by Mond Vision to have access to the market and connect bots and algorithms to perform operations
							in order to achieve profits to user.
							<br /><br />
							 2.3 “We,” and “Us” refers to Mond Vision.
							<br /><br />
							2.4 “Personal Information” or “Personal Data” or “your data” refers to any information relating to you, as
							an identified or identifiable natural person, including your name, an identification number, location data,
							or an online identifier or to one or more factors specific to the physical, economic, cultural or social
							identity of you as a natural person.
						</PDark>
						<Title size='1.7'><span>3. How do we protect personal information?</span></Title>
						<PDark size='1'>
							As used herein, the following terms are defined as follows:
							<br /><br />
							The Company respects the privacy of any users who access its website, and it is therefore committed
							to taking all reasonable steps to safeguard any existing or prospective clients, applicants and website
							visitors.
							<br /><br />
							We have the necessary and appropriate technical and organisational measures and procedures in place
							to ensure that your information remains secure at all times.
							<br /><br />
							The personal information that you provide us when register in the website is classified as registered
							information, which is protected in several ways. We ask a minimum set of information that we can operate,
							to protect your privacy.
							<br /><br />
							Your personal information provided during you open an account in a cryptocurrency exchange is managed
							and protected by third-party responsible for the exchange.
							Mond Vision does not have access to information provided in cryptocurrency exchanges websites.
						</PDark>
						<Title size='1.7'><span>4. Information we may collect about you</span></Title>
						<PDark size='1'>
							The information that we collect from you is as follows:
							<br /><br />
							Full Name
							<br />
							Birth Date
							<br />
							E-mail
							<br />
							Phone Number
							<br /><br />
							Information we receive about you from other sources:
							<br /><br />
							We just obtain your account balances and trading orders information in cryptocurrency exchanges
							to be able to provide a better trading experience.
						</PDark>
						<Title size='1.7'><span>5. Disclosure of your personal information</span></Title>
						<PDark size='1'>
							The Company will not disclose any of its clients’ confidential information to a third party,
							except to the extent that it is required to do so pursuant to any applicable laws, rules or regulations.
						</PDark>
						<Title size='1.7'><span>6. Where we store your personal data</span></Title>
						<PDark size='1'>
							Our operations are supported by a network of computers, servers, and other infrastructure and information
							technology, including, but not limited to, third-party service providers. We and our third-party service
							providers and business partners store and process your personal data in the European Union.
						</PDark>
						<Title size='1.7'><span>7. Transfers of Personal Information outside of your country</span></Title>
						<PDark size='1'>
							By using our products and services, you consent to your Personal Data being transferred to other countries,
							including countries that have differing levels of privacy and data protection laws than your country. In
							all such transfers, we will protect your personal information as described in this Privacy Notice, and
							ensure that appropriate information sharing contractual agreements are in place.
						</PDark>
						<Title size='1.7'><span>8. Data Retention</span></Title>
						<PDark size='1'>
							Safeguarding the privacy of your personal information is of utmost importance to us, whether you interact
							with us personally, by phone, by email, over the internet or any other electronic medium. We will hold
							personal information, for as long as we have a business relationship with you, in secure computer storage
							facilities, and we take the necessary measures to protect the personal information we hold from misuse,
							loss, unauthorised access, modification or disclosure.
						</PDark>
						<Title size='1.7'><span>9. Changes to this Privacy Notice</span></Title>
						<PDark size='1'>
							Our Privacy Notice is reviewed regularly to ensure that any new obligations and technologies, as well
							as any changes to our business operations and practices are taken into consideration, as well as that it
							remains abreast of the changing regulatory environment. Any personal information we hold will be governed
							by our most recent Privacy Notice.
							<br /><br />
							If we decide to change our Privacy Notice, we will post those changes to this Privacy Notice and other
							places we deem appropriate so that you are aware of what information we collect, how we use it, and under
							what circumstances, if any, we disclose it.
						</PDark>
						<Title size='1.7'><span>10. Our products and services are not available to children</span></Title>
						<PDark size='1'>
							Our products and services are not directed to persons under the age of 18, hereinafter “Children”,
							“Child” and we do not knowingly collect personal information from Children. If we learn that we have
							inadvertently gathered personal information from a Child, we will take legally permissible measures to
							remove that information from our records. The Company will require the user to close his or her account
							and will not allow the use of our products and services. If you are a parent or guardian of a Child, and
							you become aware that a Child has provided personal information to us, please contact us at
							contact@mond.vision and you may request to exercise your applicable access, rectification,
							cancellation, and/or objection rights.
						</PDark>
						<Title size='1.7'><span>11. If you have a complaint</span></Title>
						<PDark size='1'>
							Any questions, complaints, comments and requests regarding this Privacy Notice are welcome and should
							be addressed to contact@mond.vision.
						</PDark>
					</PrivacyText>
				</Container>
			</ContainerMain>
		</>
	)
}

export default PrivacyComp

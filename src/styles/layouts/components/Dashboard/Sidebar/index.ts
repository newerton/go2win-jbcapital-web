import styled from 'styled-components'

import { Menu } from 'antd'

export const Container = styled.div`
	height: 100%;
	width: 300px;

	> ul {
		height: 100vh;
	}

	.ant-menu-item {
		display: flex;
		align-items: center;
	}

	.ant-menu-submenu-title {
		display: flex;
		align-items: center;
	}
`

export const CustomMenu = styled(Menu)`
	height: 100vh;
`

export const ButtonToggle = styled.button`
	background: none;
	border: none;
	display: flex;
	padding: 10px 20px;

	:focus {
		outline: 0;
	}
`

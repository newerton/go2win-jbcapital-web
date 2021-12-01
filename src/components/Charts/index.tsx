import React from 'react'

import { DataLine, DataPie } from './types'

import { ResponsivePie } from '@nivo/pie'
import { ResponsiveLine } from '@nivo/line'
import { ResponsiveBar } from '@nivo/bar'

export const ChartBarUSD = ({ data /* see data tab */ }: { data: any }) => (
	<ResponsiveBar
		data={data}
		keys={['USD / USDT']}
		indexBy='Exchange'
		margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
		padding={0.3}
		colors={{ scheme: 'dark2' }}
		// defs={[
		// 	{
		// 		id: 'dots',
		// 		type: 'patternDots',
		// 		background: 'inherit',
		// 		color: '#38bcb2',
		// 		size: 4,
		// 		padding: 1,
		// 		stagger: true,
		// 	},
		// 	{
		// 		id: 'lines',
		// 		type: 'patternLines',
		// 		background: 'inherit',
		// 		color: '#eed312',
		// 		rotation: -45,
		// 		lineWidth: 6,
		// 		spacing: 10,
		// 	},
		// ]}
		// fill={[
		// 	{
		// 		match: {
		// 			id: 'fries',
		// 		},
		// 		id: 'dots',
		// 	},
		// 	{
		// 		match: {
		// 			id: 'sandwich',
		// 		},
		// 		id: 'lines',
		// 	},
		// ]}
		borderColor={{ from: 'color', modifiers: [['darker', 1.6]] }}
		axisTop={null}
		axisRight={null}
		axisBottom={{
			tickSize: 5,
			tickPadding: 5,
			tickRotation: 0,
			legend: 'Exchange',
			legendPosition: 'middle',
			legendOffset: 32,
		}}
		axisLeft={{
			tickSize: 2,
			tickPadding: -5,
			tickRotation: 0,
			legend: 'Amount',
			legendPosition: 'middle',
			legendOffset: -40,
		}}
		labelTextColor={{ from: 'color', modifiers: [['darker', 3]] }}
		legends={[
			{
				dataFrom: 'keys',
				anchor: 'bottom-right',
				direction: 'column',
				justify: false,
				translateX: 120,
				translateY: 0,
				itemsSpacing: 2,
				itemWidth: 100,
				itemHeight: 20,
				itemDirection: 'left-to-right',
				itemOpacity: 0.85,
				symbolSize: 20,
				effects: [
					{
						on: 'hover',
						style: {
							itemOpacity: 1,
						},
					},
				],
			},
		]}
		animate={true}
		motionStiffness={90}
		motionDamping={15}
	/>
)

export const ChartBarBTC = ({ data /* see data tab */ }: { data: any }) => (
	<ResponsiveBar
		data={data}
		keys={['BTC']}
		indexBy='Exchange'
		margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
		padding={0.3}
		colors={{ scheme: 'nivo' }}
		// defs={[
		// 	{
		// 		id: 'dots',
		// 		type: 'patternDots',
		// 		background: 'inherit',
		// 		color: '#38bcb2',
		// 		size: 4,
		// 		padding: 1,
		// 		stagger: true,
		// 	},
		// 	{
		// 		id: 'lines',
		// 		type: 'patternLines',
		// 		background: 'inherit',
		// 		color: '#eed312',
		// 		rotation: -45,
		// 		lineWidth: 6,
		// 		spacing: 10,
		// 	},
		// ]}
		// fill={[
		// 	{
		// 		match: {
		// 			id: 'fries',
		// 		},
		// 		id: 'dots',
		// 	},
		// 	{
		// 		match: {
		// 			id: 'sandwich',
		// 		},
		// 		id: 'lines',
		// 	},
		// ]}
		borderColor={{ from: 'color', modifiers: [['darker', 1.6]] }}
		axisTop={null}
		axisRight={null}
		axisBottom={{
			tickSize: 5,
			tickPadding: 5,
			tickRotation: 0,
			legend: 'Exchange',
			legendPosition: 'middle',
			legendOffset: 32,
		}}
		axisLeft={{
			tickSize: 5,
			tickPadding: 5,
			tickRotation: 0,
			legend: 'Amount',
			legendPosition: 'middle',
			legendOffset: -40,
		}}
		labelTextColor={{ from: 'color', modifiers: [['darker', 3]] }}
		legends={[
			{
				dataFrom: 'keys',
				anchor: 'bottom-right',
				direction: 'column',
				justify: false,
				translateX: 120,
				translateY: 0,
				itemsSpacing: 2,
				itemWidth: 100,
				itemHeight: 20,
				itemDirection: 'left-to-right',
				itemOpacity: 0.85,
				symbolSize: 20,
				effects: [
					{
						on: 'hover',
						style: {
							itemOpacity: 1,
						},
					},
				],
			},
		]}
		animate={true}
		motionStiffness={90}
		motionDamping={15}
	/>
)

export const ChartLineProfit = ({ data }: { data: DataLine[] }) => (
	<ResponsiveLine
		data={data}
		margin={{ top: 50, right: 50, bottom: 50, left: 60 }}
		xScale={{ type: 'point' }}
		yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: true, reverse: false }}
		yFormat=' >-.2f'
		axisTop={null}
		axisRight={null}
		colors={{ scheme: 'dark2' }}
		lineWidth={2}
		axisBottom={{
			orient: 'bottom',
			tickSize: 5,
			tickPadding: 5,
			tickRotation: 0,
			legend: 'Day',
			legendOffset: 36,
			legendPosition: 'middle',
		}}
		axisLeft={{
			orient: 'left',
			tickSize: 5,
			tickPadding: 5,
			tickRotation: 0,
			legend: 'Amount',
			legendOffset: -40,
			legendPosition: 'middle',
		}}
		useMesh={true}
		enablePointLabel={true}
		enableGridX={false}
		enableGridY={false}
		// legends={[
		// 	{
		// 		anchor: 'bottom-right',
		// 		direction: 'column',
		// 		justify: false,
		// 		translateX: 100,
		// 		translateY: 0,
		// 		itemsSpacing: 0,
		// 		itemDirection: 'left-to-right',
		// 		itemWidth: 80,
		// 		itemHeight: 20,
		// 		itemOpacity: 0.75,
		// 		symbolSize: 12,
		// 		symbolShape: 'circle',
		// 		symbolBorderColor: 'rgba(0, 0, 0, .5)',
		// 		effects: [
		// 			{
		// 				on: 'hover',
		// 				style: {
		// 					itemBackground: 'rgba(0, 0, 0, .03)',
		// 					itemOpacity: 1,
		// 				},
		// 			},
		// 		],
		// 	},
		// ]}
	/>
)

export const ChartPie = ({ data }: { data: DataPie[] }) => (
	<ResponsivePie
		data={data}
		margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
		innerRadius={0.5}
		padAngle={0.7}
		cornerRadius={3}
		colors={{ scheme: 'nivo' }}
		borderWidth={1}
		borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
		radialLabelsSkipAngle={10}
		radialLabelsTextXOffset={6}
		radialLabelsTextColor='#333333'
		radialLabelsLinkOffset={0}
		radialLabelsLinkDiagonalLength={16}
		radialLabelsLinkHorizontalLength={24}
		radialLabelsLinkStrokeWidth={1}
		radialLabelsLinkColor={{ from: 'color' }}
		slicesLabelsSkipAngle={10}
		slicesLabelsTextColor='#333333'
		animate={true}
		motionStiffness={90}
		motionDamping={15}
		defs={[
			{
				id: 'dots',
				type: 'patternDots',
				background: 'inherit',
				color: 'rgba(255, 255, 255, 0.3)',
				size: 4,
				padding: 1,
				stagger: true,
			},
			{
				id: 'lines',
				type: 'patternLines',
				background: 'inherit',
				color: 'rgba(255, 255, 255, 0.3)',
				rotation: -45,
				lineWidth: 6,
				spacing: 10,
			},
		]}
		fill={[
			{
				match: {
					id: 'ruby',
				},
				id: 'dots',
			},
			{
				match: {
					id: 'c',
				},
				id: 'dots',
			},
			{
				match: {
					id: 'go',
				},
				id: 'dots',
			},
			{
				match: {
					id: 'python',
				},
				id: 'dots',
			},
			{
				match: {
					id: 'scala',
				},
				id: 'lines',
			},
			{
				match: {
					id: 'lisp',
				},
				id: 'lines',
			},
			{
				match: {
					id: 'elixir',
				},
				id: 'lines',
			},
			{
				match: {
					id: 'javascript',
				},
				id: 'lines',
			},
		]}
		legends={[
			{
				anchor: 'bottom',
				direction: 'row',
				translateY: 56,
				itemWidth: 100,
				itemHeight: 18,
				itemTextColor: '#999',
				symbolSize: 18,
				symbolShape: 'circle',
				effects: [
					{
						on: 'hover',
						style: {
							itemTextColor: '#000',
						},
					},
				],
			},
		]}
	/>
)

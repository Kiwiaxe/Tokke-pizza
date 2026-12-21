import React from 'react'
import { Container, Categories, SortPopup } from './'

interface Props {
	className?: string;
}

export const TopBar: React.FC<Props> = ({className}) => {
	return (
	<div className='bg-white z-10 sticky top-0 py-5'>
		<Container className='flex items-center justify-between'>
			<Categories/>
			<SortPopup/>
		</Container>
	</div>
	)
}


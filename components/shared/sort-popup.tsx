import React from 'react'
import { ArrowUpDown } from 'lucide-react'

interface Props {
	className?: string;
}

export const SortPopup: React.FC<Props> = ({className}) => {
	return (
		<div className='inline-flex items-center gap-1 h-14 rounded-2xl bg-gray-50 px-5 cursor-pointer'>
			<ArrowUpDown size={16}/>
			<span className='font-bold'>Sort by:</span>
			<span className='text-primary font-bold'>popularity</span>
		</div>
	)
}
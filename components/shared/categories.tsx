import React from 'react'
import { cn } from '@/lib/utils'
interface Props {
	className?: string;
}

const categories = ['All', 'Meat', 'Spicy', 'Sweet', 'Vegetarian', 'Chicken'];


export const Categories: React.FC<Props> = ({className}) => {
	const activeIndex = 0;
	return (
		<div className={cn('inline-flex gap-4 bg-gray-50 rounded-2xl h-14 p-1', className)}>
				{categories.map((item, index) => (
				<a href={`/#${item.toLowerCase()}`} key={index} className={cn('flex items-center font-bold h-full rounded-xl px-6', activeIndex === index && 'bg-white shadow-md shadow-gray-200 text-primary')}>{item}</a>
						)
					)
				}
	</div>
	)
}
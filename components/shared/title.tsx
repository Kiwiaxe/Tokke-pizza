import React from 'react'
import { cn } from '@/lib/utils'

type TitleSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

interface Props {
	className?: string;
	text: string;
	size?: TitleSize;
}

const mapTagBySize = {
	xs: 'h5',
	sm: 'h4',
	md: 'h3',
	lg: 'h2',
	xl: 'h1',
	'2xl': 'h1'
} as const;

const mapClassNameBySize: Record<TitleSize, string> = {
	xs: 'text-[16px]',
	sm: 'text-[22px]',
	md: 'text-[26px]',
	lg: 'text-[36px]',
	xl: 'text-[40px]',
	'2xl': 'text-[48px]'
};

export const Title: React.FC<Props> = ({className, text, size = 'sm'}) => {
	return React.createElement(mapTagBySize[size], {className: cn(mapClassNameBySize[size], className)}, text);
}
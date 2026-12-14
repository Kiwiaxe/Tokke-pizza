import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Container } from './container';

interface Props {
	className?: string;
}

export const Header: React.FC<Props> = ({ className }) => {
	return (
		<header className={cn('border-b', className)}>
			<Container className='flex items-center justify-between py-8'>
				<div className='flex items-center gap-4'>
					<Image alt='logo' height={35} src='/logo.png' width={35} />
					<div>
						<h1 className='text-2xl uppercase font-black'>Tokke Pizza</h1>
						<p className='text-sm text-gray-400 leading-3'>
							couldn&apos;t be tastier
						</p>
					</div>
				</div>
			</Container>
		</header>
	);
};

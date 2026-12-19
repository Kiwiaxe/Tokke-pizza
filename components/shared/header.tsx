import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Container } from './container';
import { User, ShoppingCart, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface Props {
	className?: string;
}

export const Header: React.FC<Props> = ({ className }) => {
	return (
		<header className={cn('border-b', className)}>
			<Container className='flex items-center justify-between py-8'>
				<Link href='/'>
					<div className='flex items-center gap-4'>
						<Image alt='logo' height={35} src='/logo.png' width={35} />
						<div>
							<h1 className='text-2xl uppercase font-black'>Tokke Pizza</h1>
							<p className='text-sm text-gray-400 leading-3'>
								couldn&apos;t be tastier
							</p>
						</div>
					</div>
				</Link>
				<div className='flex items-center gap-3'>
					<Button variant='outline'>
						<User size={16} />
						Sign In
					</Button>
						<Button className='relative group'>
							<span>$0</span>
							<span className='h-6 bg-white/30 mx-2 w-[1px]'/>
							<div className='flex items-center gap-1 transition duration-300 group-hover:opacity-0 group-hover:delay-0 delay-100'>
								<ShoppingCart strokeWidth={2} size={16}/>
								<span>0</span>
							</div>
							<ArrowRight
								size={20}
								className='absolute opacity-0 right-9 -translate-x-2 transition delay-50 duration-300 group-hover:opacity-100 group-hover:translate-x-2'
							/>
						</Button>
					</div>
			</Container>
		</header>
	);
};

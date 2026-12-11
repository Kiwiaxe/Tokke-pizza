import { Button } from '@/components/ui/button';
import { Container } from '@/components/shared';
export default function Home() {
	return (
		<Container className='mt-5 flex items-center gap-4'>
			<h1>Home</h1>
			<Button>Order Pizza</Button>
			<Button variant='secondary'>Cart</Button>
			<Button variant='outline'>sign in</Button>
		</Container>
	);
}

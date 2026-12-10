import { Button } from '@/components/ui/button'
export default function Home() {
  return (
    <div className="flex items-center gap-4 p-6">
    <h1>Home</h1>
    <Button>Order Pizza</Button>
    <Button variant="secondary">Cart</Button>
    </div>
  );
}

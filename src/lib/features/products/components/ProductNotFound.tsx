import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ProductNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <h1 className="text-4xl font-bold mb-4">Product not found</h1>
      <p className="text-muted-foreground mb-8 max-w-md">
        The product you&apos;re looking for doesn&apos;t exist or may have been removed.
      </p>
      <Button asChild>
        <Link href="/products">Back to Products</Link>
      </Button>
    </div>
  );
}

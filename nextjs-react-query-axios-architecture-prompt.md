# Next.js React Query Axios Architecture Prompt

We are building a frontend using the latest Next.js App Router, React, TanStack React Query, Axios, TypeScript, and Sonner for toast notifications.

Please create a scalable API architecture with the following structure:

```txt
src/
  lib/
    api/
      client.ts
      error.types.ts
    features/
      feature-name/
        api/
          feature.service.ts
        hooks/
          use-feature-query.ts
          use-feature-mutation.ts
        types/
          feature.types.ts
        components/
          FeatureComponent.tsx
```

## Requirements

### 1. Create a reusable Axios instance

Create the Axios instance in:

```txt
src/lib/api/client.ts
```

The Axios client should:

- Use a configurable `baseURL` from environment variables, for example `NEXT_PUBLIC_API_URL`.
- Set default JSON headers.
- Include `withCredentials: true` if needed for cookie-based authentication.
- Handle API errors globally using an Axios response interceptor.
- Extract and show only the `title` from the API error response using Sonner toast.
- Reject the original error after handling it so React Query can still access the error.

### 2. Create a default API error type

Create the type in:

```txt
src/lib/api/error.types.ts
```

The API error response shape is:

```ts
export type ApiError = {
  type: string;
  title: string;
  status: number;
  detail: string;
  instance: string;
  additionalProp1?: string;
  additionalProp2?: string;
  additionalProp3?: string;
};
```

### 3. Configure Sonner globally

Add the `<Toaster />` component in the root layout.

Example:

```tsx
import { Toaster } from "sonner";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
```

### 4. Use feature-based folders

Each feature should live inside:

```txt
src/lib/features/[feature-name]/
```

Each feature must contain:

```txt
api/
hooks/
types/
components/
```

### 5. API services must be class-based

Each feature should have an API service class with `static async` methods.

Example:

```ts
import { apiClient } from "@/lib/api/client";
import type { Product, CreateProductRequest } from "../types/product.types";

export class ProductService {
  static async getAll(): Promise<Product[]> {
    const response = await apiClient.get<Product[]>("/products");
    return response.data;
  }

  static async create(payload: CreateProductRequest): Promise<Product> {
    const response = await apiClient.post<Product>("/products", payload);
    return response.data;
  }
}
```

### 6. React Query hooks should wrap service methods

Example:

```ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ProductService } from "../api/product.service";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: ProductService.getAll,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ProductService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
```

### 7. Include the React Query provider setup

Create:

```txt
src/providers/react-query-provider.tsx
```

The provider should:

- Be a client component.
- Use `QueryClientProvider`.
- Create the `QueryClient` safely for the client side.
- Wrap the application in the root layout.

### 8. Use clean TypeScript patterns

Follow these rules:

- Use strong request and response types.
- Avoid `any` unless truly necessary.
- Use clear file names.
- Use feature-based imports.
- Use reusable query keys where useful.
- Keep API calls inside service classes only.
- Keep React Query logic inside hooks only.
- Keep UI logic inside components only.

### 9. Include an example feature

Include a complete example feature implementation, such as a `products` feature.

The example should include:

```txt
src/lib/features/products/
  api/
    product.service.ts
  hooks/
    use-products.ts
    use-create-product.ts
  types/
    product.types.ts
  components/
    ProductsList.tsx
```

## Final answer should include

The generated answer should include:

- Full folder structure.
- `client.ts`.
- `error.types.ts`.
- React Query provider.
- Root layout setup with Sonner and React Query provider.
- Example feature service.
- Example feature types.
- Example feature hooks.
- A small example component using the hooks.

## Important notes

The shared Axios client should be located in:

```txt
src/lib/api/client.ts
```

Do not create a separate Axios instance for every feature.

Each feature service should import and use the shared Axios client.

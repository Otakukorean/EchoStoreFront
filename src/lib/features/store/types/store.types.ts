export interface StoreResponse {
  store : Store
}

export interface Store {
  id: string;
  name: string;
  slug: string;
  description: string;
  logoUrl: string;
  coverUrl: string;
  createdAt: string;
  ownerId: string;
}

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import type { Product } from './product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private productsSubject = new BehaviorSubject<Product[]>([
    {
      id: 1,
      name: 'Smartphone Phone',
      category: 'electronics',
      price: 599,
      description: 'High-quality smartphone with latest features',
      rating: 4.5,
    },
    {
      id: 2,
      name: 'Laptop Computer',
      category: 'electronics',
      price: 1299,
      description: 'Powerful laptop for work and gaming',
      rating: 4.8,
    },
    {
      id: 3,
      name: 'Wireless Headphones',
      category: 'electronics',
      price: 199,
      description: 'Noise-cancelling wireless headphones',
      rating: 4.3,
    },
    {
      id: 4,
      name: 'Smart Watch',
      category: 'wearables',
      price: 299,
      description: 'Advanced fitness tracking smartwatch',
      rating: 4.6,
    },
    {
      id: 5,
      name: 'Fitness Band',
      category: 'wearables',
      price: 99,
      description: 'Compact fitness tracking band',
      rating: 4.2,
    },
  ]);

  products$ = this.productsSubject.asObservable();

  getProducts(): Observable<Product[]> {
    return this.products$;
  }

  getProductById(id: number): Observable<Product | undefined> {
    return new Observable((observer) => {
      const product = this.productsSubject.value.find((p) => p.id === id);
      observer.next(product);
      observer.complete();
    });
  }

  addProduct(product: Omit<Product, 'id'>): void {
    const newProduct: Product = {
      id: Math.max(...this.productsSubject.value.map((p) => p.id), 0) + 1,
      ...product,
    };
    this.productsSubject.next([...this.productsSubject.value, newProduct]);
  }
}

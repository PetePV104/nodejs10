import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ProductService } from '../../product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
  imports: [CommonModule, FormsModule],
})
export class ProductsComponent {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  router = inject(Router);

  private searchSubject = new Subject<string>();
  searchValue: string = '';
  loading$ = new Subject<boolean>();

  products$ = this.route.queryParams.pipe(
    switchMap((params) => {
      this.loading$.next(true);
      return this.productService.getProducts().pipe(
        map((products: any[]) => {
          let filtered: any[] = products;

          if (params['search']) {
            filtered = filtered.filter((p: any) =>
              p.name.toLowerCase().includes(params['search'].toLowerCase()),
            );
          }

          if (params['category']) {
            filtered = filtered.filter((p: any) => p.category === params['category']);
          }

          this.loading$.next(false);
          return filtered;
        }),
      );
    }),
  );

  constructor() {
    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((searchValue) => {
          this.router.navigate([], {
            queryParams: searchValue ? { search: searchValue } : {},
            queryParamsHandling: 'merge',
          });
          return [];
        }),
      )
      .subscribe();
  }

  onSearchChange(value: string) {
    this.searchValue = value;
    this.searchSubject.next(value);
  }

  goToDetails(id: number) {
    this.router.navigate(['/products', id]);
  }

  filterByCategory(category: string) {
    this.router.navigate([], {
      queryParams: { category },
      queryParamsHandling: 'merge',
    });
  }

  clearFilters() {
    this.router.navigate([], { queryParams: {} });
    this.searchValue = '';
  }
}

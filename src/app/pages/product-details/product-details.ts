import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../product.service';
import { switchMap, map } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.css'],
  imports: [CommonModule],
})
export class ProductDetailsComponent {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  loading$ = new Subject<boolean>();

  product$ = this.route.params.pipe(
    map((params) => {
      this.loading$.next(true);
      return params['id'];
    }),
    switchMap((id: string) => {
      return this.productService.getProductById(+id).pipe(
        map((product) => {
          this.loading$.next(false);
          return product;
        }),
      );
    }),
  );

  goBack() {
    this.router.navigate(['/products']);
  }
}

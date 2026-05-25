import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from "@angular/router";
import { FormsModule } from '@angular/forms';

import { CarService } from '../../service/car';
import { FilterService } from '../../service/filter';

@Component({
  selector: 'app-home',
  imports: [RouterLink, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  cars: any[] = [];
  popularCars: any[] = [];
  filters: any[] = [];

  constructor(
    public carService: CarService, 
    public filterService: FilterService, 
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    var _this = this;

    this.carService.Getcars().subscribe(function(response: any) {
      _this.cars = response;
      _this.cdr.detectChanges();
    });

    this.carService.popularCars().subscribe(function(response: any) {
      _this.popularCars = response;
      _this.cdr.detectChanges();
    });

    this.filterService.getFilters().subscribe(function(response: any) {
      _this.filters = response;
      _this.cdr.detectChanges();
    });
  }

  filter(form: any): void {
    var _this = this;

    this.filterService.filterCars(form).subscribe(function(response: any) {
      _this.cars = response.data || response;
      _this.cdr.detectChanges();
    });
  }

  
  toggleLike(car: any): void {
    if (!car) return;

   
    car.liked = !car.liked;

    
    console.log(`Liked: ${car.brand} ${car.model}`, car.liked);

   
    this.cdr.detectChanges();
  }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyService } from './currency.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  rates: any = {};
  currencies: string[] = [];
  carouselItems: any[] = [];
  isDarkTheme: boolean = true;
  amount: number = 1;
  fromCurr: string = 'USD';
  toCurr: string = 'INR';
  result: number = 0;

  constructor(private svc: CurrencyService) {}

  ngOnInit() {
    this.svc.getRates().subscribe(data => {
      this.rates = data.rates;
      this.currencies = Object.keys(data.rates);
      this.carouselItems = ['EUR', 'GBP', 'JPY', 'INR', 'CAD', 'AUD', 'CNY', 'BTC', 'AED', 'SGD']
        .map(c => ({ code: c, val: this.rates[c] }));
      this.calculate();
    });
  }

  getFilteredTo() { 
    return this.currencies.filter(c => c !== this.fromCurr); 
  }

  getFilteredFrom() { 
    return this.currencies.filter(c => c !== this.toCurr); 
  }

  calculate() {
    const rate = (1 / this.rates[this.fromCurr]) * this.rates[this.toCurr];
    this.result = this.amount * rate;
  }

  swap() {
    const temp = this.fromCurr;
    this.fromCurr = this.toCurr;
    this.toCurr = temp;
    this.calculate();
  }

  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
  }  
}
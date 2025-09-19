import { Component, inject, computed } from '@angular/core';
import { InvestmentInput } from '../investment-input.model';
import { CurrencyPipe } from '@angular/common';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-investment-results',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './investment-results.component.html',
  styleUrl: './investment-results.component.css'
})
export class InvestmentResultsComponent {

  // @Input() results ?: {
  //       year: number;
  //       interest: number;
  //       valueEndOfYear: number;
  //       annualInvestment: number;
  //       totalInterest: number;
  //       totalAmountInvested: number;
  // }[];

  // results = input<{
  //     year: number;
  //     interest: number;
  //     valueEndOfYear: number;
  //     annualInvestment: number;
  //     totalInterest: number;
  //     totalAmountInvested: number;
  // }[]>()
  private investmentService = inject(InvestmentService);

  //get is important so that value would be assigned when triggered (i guess)
  // get results() {
  //   return this.investmentService.resultData;
  // }
  results = computed(()=> this.investmentService.resultData());
  
  
}

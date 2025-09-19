import { Component,  signal, inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentInput } from '../investment-input.model';
import { InvestmentService } from '../investment.service';


@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  //value out of input - always string 
  enteredInitialInvestment = signal ('2');
  enteredAnnualInvestment = signal('3');
  enteredExpectedReturn = signal('5');
  enteredDuration = signal('10');
  // @Output() calculate = new EventEmitter<InvestmentInput>()
  // calculate = output<InvestmentInput>();

  private investmentService = inject(InvestmentService);
  
  onSubmit(){
    this.investmentService.calculateInvestmentResults({
    initialInvestment: +this.enteredInitialInvestment(), //+ - changes the type to number
    annualInvestment: +this.enteredAnnualInvestment(), 
    duration: +this.enteredDuration(),
    expectedReturn: +this.enteredExpectedReturn() //() - only used with signals
   })
  
  }


}

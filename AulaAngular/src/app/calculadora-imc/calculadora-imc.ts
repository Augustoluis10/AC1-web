import { Component } from '@angular/core';

@Component({
  selector: 'app-calculadora-imc',
  standalone: false,
  templateUrl: './calculadora-imc.html',
  styleUrl: './calculadora-imc.css'
})
export class CalculadoraIMC {

  peso: number = 0;
  altura: number = 0;
  imc: number = 0;
  resultado: string = '';

  calcularIMC(): void {
    
    this.imc = this.peso / (this.altura * this.altura );

    if (this.imc < 18.5) {
      this.resultado = "Abaixo do peso";
    } else if (this.imc >= 18.5 && this.imc <= 24.9){
      this.resultado = "Peso normal";
    } else if (this.imc >= 25 && this.imc <= 29.9){
      this.resultado = "Sobrepeso";
    } else if (this.imc >= 30 && this.imc <= 34.9){
      this.resultado = "Obesidade grau I";
    } else if (this.imc >= 35 && this.imc <= 39.9){
      this.resultado = "Obesidade grau II";
    } else {
      this.resultado = "Obesidade grau III";
    }
    }
}

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { immediateProvider } from 'rxjs/internal/scheduler/immediateProvider';

@Component({
  selector: 'app-pole-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './pole-input.component.html',
  styleUrl: './pole-input.component.css'
})
export class PoleInputComponent {
imie=""
nazwisko=""
wiek=0

 wygeneruj(){
  let login=this.imie.charAt(0)+this.nazwisko+this.wiek
alert("twoj login to" + " "+login)
}

litery="qwertyiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM"
specjalne="!@#$%^&*()"
haslo=""
dlugosc=10
znaki=true
generujHaslo(){
  let zakres=this.litery.length
  let zakres2=this.specjalne.length
  let literka
 this.haslo=''
 let alfabet=""
  for(let i=0;i<10;i++){
    if(this.znaki==true){
      let losowa=(Math.floor(Math.random()*zakres2))
      literka=this.specjalne.charAt(losowa)
      this.haslo=this.haslo+alfabet
    }else{
    let losowa=(Math.floor(Math.random()*zakres));
    literka=this.litery.charAt(losowa)
    this.haslo=this.haslo+alfabet
  }

    
  }
  console.log(this.haslo)
}

losuj(){
  let losowa=0
  for(let i=0; i<10; i++){
  losowa=(Math.floor(Math.random()*100))
  alert(losowa)
  }
  
}
}

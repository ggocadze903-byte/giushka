import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import axios from 'axios';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  constructor(private route : Router) {

  }

  signup(form : any) {
    var _this_ = this;

    axios.post("https://rentcar.stepprojects.ge/api/Users/register", form.value).then(function(response) {
      window.alert("რეგისტრაცია გავლილია");
      _this_.route.navigate(["/signin"])
    }).catch(function(err) {
      console.log(err);
    })
  }
}

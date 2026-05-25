import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from "@angular/router";
import axios from 'axios';

@Component({
  selector: 'app-signin',
  imports: [FormsModule, RouterLink],
  templateUrl: './signin.html',
  styleUrl: './signin.css',
})
export class Signin {
  constructor(private router : Router) { }

  signin(form : any) {
    var _this_ = this;

    axios.post("https://rentcar.stepprojects.ge/api/Users/login", form.value).then(function(response) {
      window.localStorage.setItem("user", JSON.stringify(response.data))
      _this_.router.navigate(["/"]);
    });

  }
}

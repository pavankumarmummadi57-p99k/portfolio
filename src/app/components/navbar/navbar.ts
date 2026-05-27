import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-navbar',

  imports: [CommonModule],

  templateUrl: './navbar.html',

  styleUrl: './navbar.css',
})

export class Navbar implements OnInit {

  isDark = false;


  ngOnInit(): void {

    const savedTheme = localStorage.getItem('theme');

    if(savedTheme === 'dark'){

      this.isDark = true;

      document.body.classList.add('dark-theme');

    }

  }


  toggleTheme(){

    this.isDark = !this.isDark;

    if(this.isDark){

      document.body.classList.add('dark-theme');

      localStorage.setItem('theme', 'dark');

    }else{

      document.body.classList.remove('dark-theme');

      localStorage.setItem('theme', 'light');

    }

  }

}
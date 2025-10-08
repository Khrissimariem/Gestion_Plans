import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from 'express';

@Component({
  selector: 'app-dash',
  templateUrl: './dash.component.html',
  styleUrl: './dash.component.css'
})
export class DashComponent {
  constructor(private route:ActivatedRoute){}

  ngOnInit(): void {
   console.log("bienvenue a dashbord ");
  }

}

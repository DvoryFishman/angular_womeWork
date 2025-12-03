import { Component } from '@angular/core';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
productElectric=[
  {name:'ac',company:'tadiran',description:'Cools the room',price:1200,discountPercentage:0.5,numberOfPurchascs:29},
  {name:'oven',company:'bilding',description:'bake the food',price:1500,discountPercentage:0.1,numberOfPurchascs:13},
  {name:'washing mechine',company:'bosch',description:'cleaning clothet',price:1000,discountPercentage:0.4,numberOfPurchascs:12},
  {name:'tinko',company:'tinko',description:'vacum cleaner',price:1700,discountPercentage:0.7,numberOfPurchascs:39}
];

}

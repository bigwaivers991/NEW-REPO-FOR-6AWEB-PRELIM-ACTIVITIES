import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrls: ['./data-binding.css'],
})
export class DataBindingComponent {

  message = "Data Binding Demo";
  title = "My first app";
  description = "This is my new Angular Application";

  // Property binding
  imageUrl = "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Taka_Shiba.jpg/1200px-Taka_Shiba.jpg";
  w = 120;
  h = 130;
  altText = "Cute Cat";
  textColor = "blue";

  isHighlighted = true;
  yourName = '';

  count = 0;

  increment() {
    this.count++;
  }

  decrement() {
    this.count--;
  }
}

import { Component } from '@angular/core';
import { ElemComponent } from "./elem/elem.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ElemComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'periodusos';
}

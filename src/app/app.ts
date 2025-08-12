
import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { LifecycleDemo } from "./lifecycle-demo/lifecycle-demo";
import { Parent} from "./parent/parent";

@Component({
  selector: 'app-root',
  imports: [LifecycleDemo, Parent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'lifeCycle_hooks_demo';
}
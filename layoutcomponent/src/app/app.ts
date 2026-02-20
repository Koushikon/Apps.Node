import { Component, signal } from '@angular/core';
import { Footer } from "./components/footer/footer";
import { Header } from './components/header/header';
import { Sidebar } from './components/sidebar/sidebar';
import { MainContent } from "./components/main-content/main-content";

@Component({
  selector: 'app-root',
  imports: [Header, Footer, Sidebar, MainContent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('layoutcomponent');
}

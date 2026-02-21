import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';

interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  users: User[] = [];

  // We need this to manually tell Angular when Chrome storage replies
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    // Check if we are running safely inside the Chrome Extension environment
    if (typeof chrome !== 'undefined' && chrome.storage) {

      chrome.storage.local.get(['apiUsers'], (result: { [key: string]: any }) => {
        if (result['apiUsers']) {
          this.users = result['apiUsers'] as User[];
          this.cdr.detectChanges();
        }
      });

      chrome.storage.onChanged.addListener((changes: { [key: string]: chrome.storage.StorageChange }, areaName: string) => {
        if (areaName === 'local' && changes['apiUsers']) {
          this.users = changes['apiUsers'].newValue as User[];
          this.cdr.detectChanges();
        }
      });

    } else {
      // 🚨 FALLBACK FOR LOCAL DEVELOPMENT (ng serve) 🚨
      console.warn("Running outside of Chrome Extension. Loading mock data for UI testing.");

      this.users = [
        { id: 1, name: 'Local Dev User 1', email: 'test1@ruggedmonitoring.com' },
        { id: 2, name: 'Local Dev User 2', email: 'test2@ruggedmonitoring.com' },
        { id: 3, name: 'Local Dev User 3', email: 'test3@ruggedmonitoring.com' }
      ];
      // No need for detectChanges() here because this runs synchronously on load
    }
  }
}

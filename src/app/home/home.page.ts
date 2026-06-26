import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage {
  country = '';
  universities: any[] = [];
  isLoading = false;

  constructor(private http: HttpClient) {}

  search() {
    if (!this.country) return;
    this.isLoading = true;
    this.universities = [];
    const url = `http://universities.hipolabs.com/search?country=${this.country}`;
    this.http.get<any[]>(url).subscribe({
      next: (res) => {
        this.universities = res;
        this.isLoading = false;
      },
      error: (err) => {
        console.log(err);
        this.isLoading = false;
      }
    });
  }
}
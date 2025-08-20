import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SideBarComponent } from './components/layouts/side-bar/side-bar.component';
import { TopBarComponent } from './components/layouts/top-bar/top-bar.component';
import { FooterComponent } from './components/layouts/footer/footer.component'; 
import { CommonModule } from '@angular/common';
import { Card1Component } from './components/cards/card-1/card-1.component';
import { FormClientDataComponent } from './components/forms/form-client-data/form-client-data.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
            RouterOutlet, 
            SideBarComponent, 
            TopBarComponent, 
            FooterComponent,
            CommonModule,
            RouterLink,
            RouterLinkActive,
            Card1Component,
          ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})

export class AppComponent {
  title = 'Angular';
}

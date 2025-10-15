import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { FeaturesComponent } from './components/features/features';
import { SpecsComponent } from './components/specs/specs';
import { GalleryComponent } from './components/gallery/gallery';
import { ReviewsComponent } from './components/reviews/reviews';
import { GuaranteesComponent } from './components/guarantees/guarantees';
import { CtaComponent } from './components/cta/cta';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    FeaturesComponent,
    SpecsComponent,
    GalleryComponent,
    ReviewsComponent,
    GuaranteesComponent,
    CtaComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'E-commerce Landing';
}


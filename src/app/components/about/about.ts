import { Component } from '@angular/core';
import { PoInfoModule } from '@po-ui/ng-components';

@Component({
  selector: 'app-about',
  imports: [PoInfoModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {}

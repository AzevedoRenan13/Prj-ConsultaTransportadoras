import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { PoMenuItem, PoMenuModule, PoPageModule, PoToolbarModule } from '@po-ui/ng-components';
import { ProAppConfigService } from '@totvs/protheus-lib-core';

@Component({
  selector: 'app-root',
  imports: [CommonModule, PoToolbarModule, PoMenuModule, PoPageModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {

  constructor(private proAppConfigService: ProAppConfigService, private router: Router) {
    let isInside = false;

    try {
      isInside = this.proAppConfigService.insideProtheus();
    } catch (error) {
      sessionStorage.removeItem("ERPTOKEN");
      sessionStorage.removeItem("insideProtheus");
      isInside = false; 
    }

    if (!isInside) {
      this.proAppConfigService.loadAppConfig();
      sessionStorage.setItem("insideProtheus", "0");
      sessionStorage.setItem("ERPTOKEN",'{"access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InBKd3RQdWJsaWNLZXlGb3IyNTYifQ.eyJpc3MiOiJUT1RWUy1BRFZQTC1GV0pXVCIsInN1YiI6IkFkbWluaXN0cmFkb3IiLCJpYXQiOjE3NzM3Njc1MTEsInVzZXJpZCI6IjAwMDAwMCIsImV4cCI6MTc3Mzc3MTExMSwiZW52SWQiOiJQUk9USEVVUyJ9.FhEQyGvW3CnbPkd6tFFuS3bNXMFUliOX4D0Weu-xd7ih_PRyse8Vf9DUxV6cFdS5mUcUivzjSY6ANeFGx9_B0e_FH-yji7Gs3Ph6Rbp5Ejrp-JtVQW4gnn3j0OuAO-3pLRWvpjGxEkXcUQcD8kJZnqeR1aFjNxc5Ubc32giXp1AZvEkkj6DX7Ymk-bVWeQZrjRQbqWBTCvF0dUy00q6xj-oisLCCDDMdfGRyLxetj8e0orZQ8vLG8Sa1BZB8rlKuTscjfJyQTQMbE9iW1fCMMCrabSeIkkVbQ_OeAZTlW00tnBuI_pPRZmGeCqWssukXVfq5wN7uAZ_8hPi45BTNig","refresh_token": "ebbLaPUOenyExu4izHlBzUEB.ZbX6L9kjKD2qj9cj2H8uhn4o84gSk17_1bnm6odXXh0f9CjnAUJZwqpqm4_S0y-IYHCpDlnbIyQIDi33lMReQObgv019nCumTeC3cpE8QP0LQiwYmi7HH9W-fw24qXi7F18F8co866c5KkwOmQVbeX1CF22eVCWT8EmjRvOF2wp5cIpSyuuuaOnkkNT_3tCziR7KVAET4yHuZ_0qFfw8yzDA.Lp3-YRG1dpw1O8q5AgJX8zABSiYqnUH-16GaztOSTjGDTVLj43oX60jre8kZWtSuTlFdjCBidJO06zQUTkDpoVLgg00UUZD8Ml-dseek6gBktOdJTImvDm_CiDiUFQMtTP1JzLMOXpU3HCx89X8xqtrvasDfFKLzSJSJb-sVuKNExdn4JLJMSWm2casZvXvchzi2IwuWQSGOAEk3-AG0Zp-xGNhjGRIEASSnAyZtNRhGvyLWUD-QiTqHojyMXMHYeaPBt-LwyjZCqcXlcW3SOBqA7ShFjFi3HytmRMm9-h2si4soa3fK1CaaAPur2GEcj0FXXNmBtrmVDdpYSolk6Q","scope": "default","token_type": "Bearer","expires_in": 3600, "hasMFA": false}');
    }
  }

  readonly menus: Array<PoMenuItem> = [
    { label: 'Visualizar', action: this.viewClick.bind(this), icon: 'an an-clipboard', shortLabel: 'Visualizar'},
    { label: 'Ajuda', action: this.aboutClick.bind(this), icon: 'an an-question', shortLabel: 'Ajuda'},
    { label: 'Sair', action: this.CloseApp.bind(this), icon: 'an an-sign-out', shortLabel: 'Sair'},
    
  ];
  private viewClick() {
    this.router.navigate(['/', 'view']);
  }

  private aboutClick() {
    this.router.navigate(['/', 'about']);
  }

  private CloseApp() {
    if (this.proAppConfigService.insideProtheus()) {
      this.proAppConfigService.callAppClose();
    } else {
      alert("Clique não veio do Protheus");
    }
  }
}
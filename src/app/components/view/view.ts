import { Component } from '@angular/core';
import { PoFieldModule,PoInfoModule, PoNotificationService } from '@po-ui/ng-components';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders, HttpClientModule} from '@angular/common/http';


@Component({
  selector: 'app-view',
  imports: [PoFieldModule, PoInfoModule, FormsModule, HttpClientModule],
  templateUrl: './view.html',
  styleUrl: './view.css',
})

export class View {

  constructor(
    private http:   HttpClient,
    private poNotification: PoNotificationService) {
    
  }

  public a4Cod : string = "";
  public a4Nome : string = "";
  public a4Email : string = "";
  public a4Hpage : string = "";
  public a4Contato : string = "";


validSA4(): void {

  this.poNotification.setDefaultDuration(4000);

  var urlBase: string = "";
  var appConfig: string = "";
  var jsonConfig: any;
  var appErpToken: string = "";
  var jsonErpToken: any;
  var httpOptions = {};

  //if (sessionStorage.getItem("insideProtheus") == "0") {

    // Busca a url base dentro do appConfig.json
    appConfig = sessionStorage.getItem('ERPAPPCONFIG') ?? '';
    jsonConfig = JSON.parse(appConfig);
    urlBase = jsonConfig.api_baseUrl;

    // Busca o Token do Protheus
    appErpToken = sessionStorage.getItem('ERPTOKEN') ?? '';
    jsonErpToken = JSON.parse(appErpToken);

    // Define manualmente o httpOptions
    httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + jsonErpToken.access_token
      })
    };
  //}

   this.a4Nome    = "";
   this.a4Email   = "";
   this.a4Hpage   = "";
   this.a4Contato = "";

   if (this.a4Cod.trim().length === 0) {
    this.poNotification.warning('Por favor, insira o código da transportadora!');
    
  } 
  else {

  this.http.get<any>(urlBase + '/zWSSA4/get/id?id=' + this.a4Cod, httpOptions).subscribe({
    next: (v) => {
      this.poNotification.success('Transportadora encontrada com sucesso!');
      this.a4Nome    = v.nome;
      this.a4Email   = v.email;
      this.a4Hpage   = v.hpage;
      this.a4Contato = v.contato;
    },
    error: (e) => {
      this.poNotification.error('Erro ao buscar transportadora!');
    } 
      });
    }
  }
  
}

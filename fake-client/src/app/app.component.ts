import { Component, signal } from "@angular/core";
import { firstValueFrom } from "rxjs";
import { HttpService } from "./services/http/http.service";

@Component({
  selector: "app-root",
  standalone: false,
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss"
})
export class AppComponent {
  title = "fake-client";
  body = signal("loading");

  constructor(private http: HttpService) {
    firstValueFrom(this.http.get("/", { responseType: "text" }))
      .then(response => this.body.set(response))
      .catch(e => console.error(e));
  }
}

import { CommonModule } from "@angular/common";
import { Component, input, OnInit } from "@angular/core";
import { Character } from "../../services/rick-and-morty.service";

@Component({
  selector: "app-character-detail",
  templateUrl: "./character-detail.component.html",
  styleUrls: ["./character-detail.component.scss"],
  imports: [CommonModule],
})
export class CharacterDetailComponent implements OnInit {
  readonly character = input.required<Character | undefined>();

  ngOnInit() {}
}

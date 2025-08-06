import { Component, inject, OnInit, Signal } from '@angular/core';
import {
  RickAndMortyService,
  Character,
} from '../../services/rick-and-morty.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rick-and-morty-list',
  templateUrl: './rick-and-morty-list.component.html',
  styleUrls: ['./rick-and-morty-list.component.scss'],
  imports: [CommonModule],
})
export class RickAndMortyListComponent implements OnInit {
  // Injects
  readonly rickAndMortyService = inject(RickAndMortyService);

  // characters: Character[] = [];
  readonly loading: Signal<boolean> = this.rickAndMortyService.loading;
  readonly characters: Signal<Character[]> =
    this.rickAndMortyService.characters;

  // Resource
  readonly getCharactersRs = this.rickAndMortyService.getCharactersRs();

  ngOnInit(): void {
    this.rickAndMortyService.getCharacters().subscribe((data) => {
      // this.characters = data.results;
    });
  }

  addCharacter() {
    const newCharacter: Character = {
      id: Date.now(),
      name: 'Nuevo Personaje',
      status: 'Unknown',
      species: 'Unknown',
      image: 'https://rickandmortyapi.com/api/character/avatar/19.jpeg',
    };
    // this.characters = [newCharacter, ...this.characters];
    this.getCharactersRs.set([
      ...(this.getCharactersRs.value() ?? []),
      newCharacter,
    ]);
  }

  removeCharacter(id: number) {
    // this.characters = this.characters.filter((c) => c.id !== id);
    this.getCharactersRs.set(
      (this.getCharactersRs.value() ?? []).filter((c) => c.id !== id)
    );
  }
}

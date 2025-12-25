export class Personne {
  constructor(
    public nom: string,
    public prenom: string,
    public age: number
  ) {}

  show(): string {
    return `Nom: ${this.nom}, Prénom: ${this.prenom}, Age: ${this.age}`;
  }

}
    
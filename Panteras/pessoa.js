export default class pessoa {
  #nome;
  #horario;

  getNome() {
    return this.#nome;
  }

  setNome(nome) {
    this.#nome = nome;
  }

  getHorario() {
    return this.#horario;
  }

  setHorario(horario) {
    this.#horario = horario;
  }

  constructor(nome, horario) {
    this.#nome = nome;
    this.#horario = horario;
  }
}

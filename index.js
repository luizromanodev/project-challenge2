function getRate(vitoria, derrota) {
  let rate = vitoria - derrota
  let ranking = ""

  if (rate <= 10) {
    ranking = "Ferro"
  } else if (rate >= 11 && rate <= 20) {
    ranking = "Bronze"
  } else if (rate >= 21 && rate <= 50) {
    ranking = "Prata"
  } else if (rate >= 51 && rate <= 80) {
    ranking = "Ouro"
  } else if (rate >= 81 && rate <= 90) {
    ranking = "Diamante"
  } else if (rate >= 91 && rate <= 100) {
    ranking = "Lendário"
  } else {
    ranking = "Imortal"
  }

  return ranking
}

let herois = [
  { "nome": "Cyberion", "vitoria": 10, "derrota": 5 },
  { "nome": "Nocturnus", "vitoria": 20, "derrota": 9 },
  { "nome": "Spectral", "vitoria": 50, "derrota": 25 },
  { "nome": "Pyron", "vitoria": 100, "derrota": 20 },
  { "nome": "Arkanor", "vitoria": 200, "derrota": 115 },
  { "nome": "Vortexia", "vitoria": 200, "derrota": 100 },
  { "nome": "Nebulon", "vitoria": 500, "derrota": 100 },
]

for (let i = 0; i < herois.length; i++) {
  let vitoria = herois[i].vitoria
  let derrota = herois[i].derrota
  let ranking = getRate(vitoria, derrota)
  let rate = vitoria - derrota

  console.log(`O Herói ${herois[i].nome} tem de saldo ${rate} está no nível ${ranking}`)
}
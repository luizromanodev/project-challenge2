let herois = [
  { "nome": "Cyberion", "vitoria": 10, "derrota": 5 },
  { "nome": "Nocturnus", "vitoria": 20, "derrota": 9 },
  { "nome": "Spectral", "vitoria": 50, "derrota": 25 },
  { "nome": "Pyron", "vitoria": 100, "derrota": 20 },
  { "nome": "Arkanor", "vitoria": 200, "derrota": 115 },
  { "nome": "Vortexia", "vitoria": 200, "derrota": 100 },
  { "nome": "Nebulon", "vitoria": 500, "derrota": 100 },
]

let rank = ["Ferro", "Bronze", "Prata", "Ouro", "Diamante", "Lendário", "Imortal"]

getRate(herois, rank)

function getRate(herois, rank) {
  for (let i = 0; i < herois.length; i++) {
    let ranking = ""
    let vitoria = herois[i].vitoria
    let derrota = herois[i].derrota
    let rate = vitoria - derrota
    if (rate <= 10) {
      ranking = rank[0]
    } else if (rate >= 11 && rate <= 20) {
      ranking = rank[1]
    } else if (rate >= 21 && rate <= 50) {
      ranking = rank[2]
    } else if (rate >= 51 && rate <= 80) {
      ranking = rank[3]
    } else if (rate >= 81 && rate <= 90) {
      ranking = rank[4]
    } else if (rate >= 91 && rate <= 100) {
      ranking = rank[5]
    } else {
      ranking = rank[6]
    }
    console.log(`O Herói ${herois[i].nome} tem de saldo ${rate} está no nível ${ranking}`)
  }
}